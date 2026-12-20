import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CLI = path.join(ROOT, "bin", "cli.mjs");
const run = (...args) => execFileSync(process.execPath, [CLI, ...args], { encoding: "utf8" });
const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), "vskills-"));

const pluginSkills = JSON.parse(fs.readFileSync(path.join(ROOT, ".claude-plugin", "plugin.json"), "utf8")).skills;

test("mọi skill trong plugin.json tồn tại và có frontmatter hợp lệ", () => {
  for (const rel of pluginSkills) {
    const file = path.join(ROOT, rel, "SKILL.md");
    const text = fs.readFileSync(file, "utf8");
    const fm = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    assert.ok(fm, `thiếu frontmatter: ${rel}`);
    const name = fm[1].match(/^name:\s*(\S+)\s*$/m)?.[1];
    assert.equal(name, path.basename(rel), `name phải trùng tên thư mục: ${rel}`);
    const desc = fm[1].match(/^description:\s*(.+)$/m)?.[1];
    assert.ok(desc && desc.length > 10, `thiếu description: ${rel}`);
    assert.ok(desc.length <= 1024, `description quá 1024 ký tự: ${rel}`);
  }
});

test("install mặc định cài engineering + productivity, có marker", () => {
  const d = tmp();
  run("--dir", d);
  const names = fs.readdirSync(d);
  assert.equal(names.length, pluginSkills.length);
  assert.ok(fs.existsSync(path.join(d, "tdd", "SKILL.md")));
  assert.ok(fs.existsSync(path.join(d, "tdd", ".vskills")));
  assert.ok(!names.includes("git-guardrails-claude-code"), "misc không được cài mặc định");
});

test("--prefix đổi name trong frontmatter và tên thư mục", () => {
  const d = tmp();
  run("--dir", d, "-s", "tdd,grilling", "--prefix", "vi-");
  assert.deepEqual(fs.readdirSync(d).sort(), ["vi-grilling", "vi-tdd"]);
  const t = fs.readFileSync(path.join(d, "vi-tdd", "SKILL.md"), "utf8");
  assert.match(t, /^name: vi-tdd$/m);
});

test("--prefix đổi cả tên skill gọi qua Skill tool trong ngoặc kép", () => {
  const d = tmp();
  run("--dir", d, "-s", "grill-me,grilling", "--prefix", "vi-");
  assert.match(fs.readFileSync(path.join(d, "vi-grill-me", "SKILL.md"), "utf8"), /Skill tool với "vi-grilling"/);
  assert.match(fs.readFileSync(path.join(d, "vi-grilling", "SKILL.md"), "utf8"), /Skill tool với "vi-domain-modeling"/);
});

test("không ghi đè skill cùng tên do người khác cài, trừ khi --force", () => {
  const d = tmp();
  fs.mkdirSync(path.join(d, "tdd"));
  fs.writeFileSync(path.join(d, "tdd", "SKILL.md"), "của người khác");
  run("--dir", d, "-s", "tdd");
  assert.equal(fs.readFileSync(path.join(d, "tdd", "SKILL.md"), "utf8"), "của người khác");
  run("--dir", d, "-s", "tdd", "--force");
  assert.notEqual(fs.readFileSync(path.join(d, "tdd", "SKILL.md"), "utf8"), "của người khác");
});

test("remove chỉ gỡ skill có marker", () => {
  const d = tmp();
  run("--dir", d, "-s", "tdd,grilling");
  fs.mkdirSync(path.join(d, "cua-toi"));
  run("remove", "--dir", d);
  assert.deepEqual(fs.readdirSync(d), ["cua-toi"]);
});

test("--all cài thêm misc", () => {
  const d = tmp();
  run("--dir", d, "--all");
  assert.ok(fs.existsSync(path.join(d, "git-guardrails-claude-code", "SKILL.md")));
});

const runHome = (home, ...args) =>
  execFileSync(process.execPath, [CLI, ...args], { encoding: "utf8", cwd: home, env: { ...process.env, HOME: home, USERPROFILE: home } });

test("-a antigravity cài global vào ~/.gemini/config/skills", () => {
  const h = tmp();
  runHome(h, "-a", "antigravity", "-s", "tdd");
  assert.ok(fs.existsSync(path.join(h, ".gemini", "config", "skills", "tdd", "SKILL.md")));
});

test("-p -a all không cài trùng .agents/skills hai lần", () => {
  const h = tmp();
  const out = runHome(h, "-p", "-a", "all", "-s", "tdd");
  assert.ok(fs.existsSync(path.join(h, ".claude", "skills", "tdd", "SKILL.md")));
  assert.ok(fs.existsSync(path.join(h, ".agents", "skills", "tdd", "SKILL.md")));
  assert.match(out, /Xong: 2 lượt cài/);
});

test("không file nào trong gói npm dùng CRLF (npm đóng gói từ working tree, không qua .gitattributes)", () => {
  const bad = [];
  const walk = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) walk(p);
      else if (/\.(md|sh|mjs|json|yaml)$/.test(e.name) && fs.readFileSync(p, "utf8").includes("\r\n")) bad.push(path.relative(ROOT, p));
    }
  };
  for (const d of ["bin", "skills", ".claude-plugin"]) walk(path.join(ROOT, d));
  assert.deepEqual(bad, [], "Có file CRLF; sửa bằng: rm <file> && git checkout -- <file>");
});
