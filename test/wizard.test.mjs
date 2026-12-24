import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const TEMPLATE = fs.readFileSync(path.join(ROOT, "skills", "engineering", "wizard", "template.sh"), "utf8");
const hasBash = spawnSync("bash", ["-c", "exit 0"]).status === 0;

// Chạy thư viện thật của template với một stage: hỏi KEY rồi ghi vào .env.
function runStage(fn, env, stdin) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "vskills-wizard-"));
  const at = TEMPLATE.indexOf("\nrun_wizard() {");
  assert.ok(at > 0, "không tìm thấy run_wizard trong template");
  fs.writeFileSync(path.join(dir, "wizard.sh"), `${TEMPLATE.slice(0, at)}\n${fn} KEY "Nhập KEY:"\nwrite_env KEY "$KEY"\n`);
  fs.writeFileSync(path.join(dir, ".env"), env);
  const r = spawnSync("bash", ["wizard.sh"], {
    cwd: dir, input: stdin, encoding: "utf8", timeout: 20000, env: { ...process.env, ENV_FILE: ".env" },
  });
  assert.equal(r.error, undefined, "wizard bị treo hoặc không chạy được");
  return { status: r.status, out: r.stdout + r.stderr, env: fs.readFileSync(path.join(dir, ".env"), "utf8") };
}

for (const fn of ["ask", "ask_secret"]) {
  for (const saved of ['KEY="a\\nb"\n', 'KEY="a$b"\n', 'KEY="a"b"\n', 'KEY="a$b" # ghi chú\n', 'KEY="a\\"b" # ghi chú\n', 'export KEY="a$b"\n']) {
    test(`${fn}: Enter trên giá trị không giải mã được (${saved.trim()}) thì cảnh báo và hỏi lại`, { skip: !hasBash }, () => {
      const r = runStage(fn, saved, "\nmoi\n");
      assert.equal(r.status, 0, r.out);
      assert.match(r.out, /không đọc được giá trị KEY đã lưu/);
      assert.equal(r.env, `${saved.startsWith("export ") ? "export " : ""}KEY='moi'\n`);
    });
  }

  test(`${fn}: Enter rồi EOF thì thoát lỗi, .env còn nguyên`, { skip: !hasBash }, () => {
    const r = runStage(fn, 'KEY="a$b"\n', "\n");
    assert.notEqual(r.status, 0);
    assert.equal(r.env, 'KEY="a$b"\n');
  });

  test(`${fn}: Enter giữ giá trị giải mã được`, { skip: !hasBash }, () => {
    const r = runStage(fn, 'KEY="cu"\n', "\n");
    assert.equal(r.status, 0, r.out);
    assert.equal(r.env, "KEY='cu'\n");
  });

  for (const [saved, want] of [
    ['KEY="cu" # ghi chú\n', "KEY='cu'\n"],
    ['KEY="a#b" # "ghi chú"\n', "KEY='a#b'\n"],
    ["KEY='cu' # it's\n", "KEY='cu'\n"],
    ["KEY='a'\\'' #b'\n", "KEY='a'\\'' #b'\n"],
    ["export KEY=cu\n", "export KEY='cu'\n"],
  ]) {
    test(`${fn}: Enter giữ đúng giá trị của dòng viết tay (${saved.trim()})`, { skip: !hasBash }, () => {
      const r = runStage(fn, saved, "\n");
      assert.equal(r.status, 0, r.out);
      assert.equal(r.env, want);
    });
  }

  test(`${fn}: key chưa lưu thì Enter vẫn cho để trống`, { skip: !hasBash }, () => {
    const r = runStage(fn, "KHAC=1\n", "\n");
    assert.equal(r.status, 0, r.out);
    assert.equal(r.env, "KHAC=1\nKEY=''\n");
  });
}
