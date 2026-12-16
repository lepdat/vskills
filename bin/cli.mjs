#!/usr/bin/env node
// CLI cài bộ skill vskills (tiếng Việt).
// Dùng: npx @devlepdat/vskills [lệnh] [tuỳ chọn]   (chạy "help" để xem đủ)

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const PKG_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SKILLS_ROOT = path.join(PKG_ROOT, "skills");
const MARKER = ".vskills";
const PKG = JSON.parse(fs.readFileSync(path.join(PKG_ROOT, "package.json"), "utf8"));

// Nhóm mặc định giống bản gốc khuyên dùng hằng ngày; misc phải bật thêm.
const DEFAULT_GROUPS = ["engineering", "productivity"];
const ALL_GROUPS = ["engineering", "productivity", "misc"];

// Thư mục đích theo agent: home = cài global, project = cài vào repo hiện tại (-p).
// "agents" là thư mục Agent Skills chung (Codex và harness tương thích).
// Antigravity: global ở ~/.gemini/config/skills, theo repo đọc .agents/skills.
const AGENT_DIRS = {
  claude: { home: ".claude/skills", project: ".claude/skills" },
  agents: { home: ".agents/skills", project: ".agents/skills" },
  antigravity: { home: ".gemini/config/skills", project: ".agents/skills" },
};

const HELP = `vskills v${PKG.version} — bộ skill tiếng Việt cho agent lập trình

Lệnh:
  install (mặc định)   Cài skill
  list                 Liệt kê skill có trong gói (và đã cài hay chưa)
  remove               Gỡ các skill do gói này cài
  help                 Hiện trợ giúp

Tuỳ chọn:
  -a, --agent <tên>    claude (mặc định) | antigravity | agents | all  (có thể lặp, hoặc ngăn bằng dấu phẩy)
  -p, --project        Cài vào repo hiện tại thay vì thư mục home
  -d, --dir <path>     Cài vào thư mục tuỳ ý (bỏ qua --agent/--project)
  -s, --skills <a,b>   Chỉ cài/gỡ các skill này (theo tên, vd: tdd,grilling)
  -g, --groups <a,b>   Nhóm cần cài: ${ALL_GROUPS.join(", ")} (mặc định: ${DEFAULT_GROUPS.join(",")})
      --all            Cài cả 3 nhóm (gồm misc)
      --prefix <tiền>  Đổi tên skill thành <tiền><tên>, vd --prefix vi- → /vi-tdd
                       (để chạy song song với bản tiếng Anh mà không trùng tên)
  -f, --force          Ghi đè skill trùng tên không do gói này cài
  -y, --yes            Không hỏi lại
      --dry-run        Chỉ in ra sẽ làm gì

Ví dụ:
  npx @devlepdat/vskills                       # cài vào ~/.claude/skills
  npx @devlepdat/vskills -p                    # cài vào repo hiện tại
  npx @devlepdat/vskills -a antigravity        # Antigravity (~/.gemini/config/skills)
  npx @devlepdat/vskills -a all --prefix vi-   # Claude + Codex, đổi tên thành vi-*
  npx @devlepdat/vskills -s tdd,grilling,diagnosing-bugs
  npx @devlepdat/vskills remove
`;

function parseArgs(argv) {
  const opts = { cmd: "install", agents: [], skills: null, groups: null, all: false, prefix: "", force: false, yes: false, dryRun: false, project: false, dir: null };
  const take = (i) => {
    if (i + 1 >= argv.length) die(`Thiếu giá trị cho ${argv[i]}`);
    return argv[i + 1];
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    switch (a) {
      case "install": case "list": case "remove": case "help": opts.cmd = a; break;
      case "-h": case "--help": opts.cmd = "help"; break;
      case "-v": case "--version": console.log(PKG.version); process.exit(0);
      case "-a": case "--agent": opts.agents.push(...take(i).split(",")); i++; break;
      case "-p": case "--project": opts.project = true; break;
      case "-d": case "--dir": opts.dir = take(i); i++; break;
      case "-s": case "--skills": opts.skills = take(i).split(",").map((s) => s.trim()).filter(Boolean); i++; break;
      case "-g": case "--groups": opts.groups = take(i).split(",").map((s) => s.trim()).filter(Boolean); i++; break;
      case "--all": opts.all = true; break;
      case "--prefix": opts.prefix = take(i); i++; break;
      case "-f": case "--force": opts.force = true; break;
      case "-y": case "--yes": opts.yes = true; break;
      case "--dry-run": opts.dryRun = true; break;
      default: die(`Không hiểu tham số: ${a}\nChạy "npx @devlepdat/vskills help" để xem cách dùng.`);
    }
  }
  if (opts.agents.length === 0) opts.agents = ["claude"];
  if (opts.agents.includes("all")) opts.agents = Object.keys(AGENT_DIRS);
  for (const ag of opts.agents) if (!AGENT_DIRS[ag]) die(`Agent không hỗ trợ: ${ag}. Chọn: ${Object.keys(AGENT_DIRS).join(", ")}, all — hoặc dùng --dir.`);
  if (opts.prefix && !/^[a-z0-9-]+$/.test(opts.prefix)) die("--prefix chỉ được chứa a-z, 0-9 và dấu gạch ngang.");
  return opts;
}

function die(msg) {
  console.error(`Lỗi: ${msg}`);
  process.exit(1);
}

// Tìm mọi skill (thư mục có SKILL.md) trong gói, kèm nhóm của nó.
function discoverSkills() {
  const out = [];
  for (const group of ALL_GROUPS) {
    const gdir = path.join(SKILLS_ROOT, group);
    if (!fs.existsSync(gdir)) continue;
    for (const name of fs.readdirSync(gdir).sort()) {
      const sdir = path.join(gdir, name);
      if (fs.existsSync(path.join(sdir, "SKILL.md"))) out.push({ name, group, src: sdir, description: readDescription(sdir) });
    }
  }
  return out;
}

function readDescription(sdir) {
  const text = fs.readFileSync(path.join(sdir, "SKILL.md"), "utf8");
  const m = text.match(/^description:\s*(.+)$/m);
  return m ? m[1].replace(/^["']|["']$/g, "") : "";
}

function selectSkills(all, opts) {
  const groups = opts.all ? ALL_GROUPS : opts.groups ?? DEFAULT_GROUPS;
  for (const g of groups) if (!ALL_GROUPS.includes(g)) die(`Nhóm không tồn tại: ${g}`);
  if (opts.skills) {
    const byName = new Map(all.map((s) => [s.name, s]));
    const missing = opts.skills.filter((n) => !byName.has(n));
    if (missing.length) die(`Không có skill: ${missing.join(", ")}. Chạy "list" để xem tên.`);
    return opts.skills.map((n) => byName.get(n));
  }
  return all.filter((s) => groups.includes(s.group));
}

function targetDirs(opts) {
  if (opts.dir) return [path.resolve(opts.dir)];
  const base = opts.project ? process.cwd() : os.homedir();
  const key = opts.project ? "project" : "home";
  // Bỏ trùng: -p -a all thì agents và antigravity cùng trỏ .agents/skills.
  return [...new Set(opts.agents.map((ag) => path.join(base, AGENT_DIRS[ag][key])))];
}

function copyDir(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dst, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else {
      fs.copyFileSync(s, d);
      if (s.endsWith(".sh")) fs.chmodSync(d, 0o755);
    }
  }
}

// Đổi tên skill trong frontmatter và các chỗ gọi /tên-skill khi dùng --prefix.
function applyPrefix(dir, prefix, allNames) {
  if (!prefix) return;
  const names = [...allNames].sort((a, b) => b.length - a.length);
  const re = new RegExp(`(^|[\\s\`("/])(${names.map(escapeRe).join("|")})(?=[\\s\`"),.:;!?]|$)`, "gm");
  const walk = (d) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) walk(p);
      else if (e.name.endsWith(".md")) {
        let t = fs.readFileSync(p, "utf8");
        t = t.replace(/^name:\s*(\S+)\s*$/m, (_, n) => `name: ${prefix}${n}`);
        // Chỉ đổi các lần gọi dạng lệnh: /tdd, `tdd`, Skill tool với "tdd" — không đụng tên file/thư mục.
        t = t.replace(re, (m, lead, n) => (lead === "/" || lead === "`" || lead === '"' ? `${lead}${prefix}${n}` : m));
        fs.writeFileSync(p, t);
      }
    }
  };
  walk(dir);
}

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function isOurs(dir) {
  return fs.existsSync(path.join(dir, MARKER));
}

function install(opts) {
  const all = discoverSkills();
  const chosen = selectSkills(all, opts);
  const allNames = new Set(all.map((s) => s.name));
  const dests = targetDirs(opts);
  let installed = 0, skipped = 0;

  for (const dest of dests) {
    console.log(`\n→ ${dest}`);
    if (!opts.dryRun) fs.mkdirSync(dest, { recursive: true });
    for (const s of chosen) {
      const finalName = opts.prefix + s.name;
      const target = path.join(dest, finalName);
      if (fs.existsSync(target) && !isOurs(target) && !opts.force) {
        console.log(`  bỏ qua  ${finalName}  (đã có skill cùng tên không do gói này cài; dùng --force để ghi đè hoặc --prefix vi-)`);
        skipped++;
        continue;
      }
      if (opts.dryRun) {
        console.log(`  sẽ cài  ${finalName}`);
        continue;
      }
      if (fs.existsSync(target)) fs.rmSync(target, { recursive: true, force: true });
      copyDir(s.src, target);
      applyPrefix(target, opts.prefix, allNames);
      fs.writeFileSync(path.join(target, MARKER), JSON.stringify({ package: PKG.name, version: PKG.version, skill: s.name, prefix: opts.prefix }, null, 2));
      console.log(`  đã cài  ${finalName}`);
      installed++;
    }
  }

  if (opts.dryRun) return console.log("\n(dry-run: chưa ghi gì)");
  console.log(`\nXong: ${installed} lượt cài, ${skipped} bỏ qua.`);
  const setupName = opts.prefix + "setup-skills";
  if (chosen.some((s) => s.name === "setup-skills")) {
    console.log(`Bước tiếp theo: mở agent trong repo của bạn và chạy /${setupName} (một lần cho mỗi repo).`);
  }
  console.log("Khởi động lại phiên agent để nó nạp skill mới.");
}

function list(opts) {
  const all = discoverSkills();
  const dests = targetDirs(opts);
  let lastGroup = "";
  for (const s of all) {
    if (s.group !== lastGroup) {
      const tag = DEFAULT_GROUPS.includes(s.group) ? "" : "  (không cài mặc định — dùng --all hoặc -g)";
      console.log(`\n[${s.group}]${tag}`);
      lastGroup = s.group;
    }
    const finalName = opts.prefix + s.name;
    const here = dests.some((d) => isOurs(path.join(d, finalName)));
    const desc = s.description.length > 90 ? s.description.slice(0, 87) + "..." : s.description;
    console.log(`  ${here ? "✓" : " "} ${finalName.padEnd(32)} ${desc}`);
  }
  console.log(`\n✓ = đã cài ở: ${dests.join(", ")}`);
}

function remove(opts) {
  const dests = targetDirs(opts);
  const wanted = opts.skills ? new Set(opts.skills.map((n) => opts.prefix + n)) : null;
  let removed = 0;
  for (const dest of dests) {
    if (!fs.existsSync(dest)) continue;
    for (const name of fs.readdirSync(dest)) {
      const dir = path.join(dest, name);
      if (!isOurs(dir)) continue;
      if (wanted && !wanted.has(name)) continue;
      if (opts.dryRun) console.log(`sẽ gỡ  ${dir}`);
      else {
        fs.rmSync(dir, { recursive: true, force: true });
        console.log(`đã gỡ  ${dir}`);
      }
      removed++;
    }
  }
  console.log(removed ? `\nGỡ ${removed} skill.` : "\nKhông có skill nào do gói này cài ở đó.");
}

const opts = parseArgs(process.argv.slice(2));
if (opts.cmd === "help") console.log(HELP);
else if (opts.cmd === "list") list(opts);
else if (opts.cmd === "remove") remove(opts);
else install(opts);
