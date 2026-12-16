<div align="center">

# vskills

**Bộ skill tiếng Việt cho agent lập trình.**
Hỏi vặn kế hoạch trước khi code, biến ý tưởng thành spec và ticket, TDD, tìm nguyên nhân gốc của bug, code review.

[![npm](https://img.shields.io/npm/v/@devlepdat/vskills.svg)](https://www.npmjs.com/package/@devlepdat/vskills)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%3E%3D18-brightgreen.svg)](package.json)
[![Agent Skills](https://img.shields.io/badge/format-Agent%20Skills-8A2BE2.svg)](#tương-thích)
[![GitHub stars](https://img.shields.io/github/stars/lepdat/vskills?style=social)](https://github.com/lepdat/vskills)

[Cài đặt](#cài-đặt) · [Bắt đầu](#bắt-đầu) · [Danh sách skill](#danh-sách-skill) · [Tương thích](#tương-thích) · [Đóng góp](CONTRIBUTING.md)

</div>

---

## Vì sao dùng vskills

- **Không "vibe coding".** Agent hỏi vặn kế hoạch, viết spec, chia ticket, viết test trước rồi mới code.
- **Tiếng Việt từ đầu đến cuối.** Trò chuyện kiểu đồng nghiệp; tài liệu (spec, ticket, PR, ADR) viết tiếng Việt hoặc tiếng Anh, tuỳ bạn chọn.
- **Nhận lệnh cả hai thứ tiếng.** Gõ "debug this" hay "tìm lỗi giúp" đều được.
- **Nhỏ và ghép được.** Mỗi skill là một file `SKILL.md`, đọc và sửa trong vài phút.

## Cài đặt

> Cần Node.js 18 trở lên. Chọn **một** cách cho mỗi agent, cài hai cách thì mỗi skill hiện hai lần.

### Claude Code: plugin (khuyên dùng, tự cập nhật)

```bash
claude plugin marketplace add lepdat/vskills
claude plugin install vskills@vskills
```

Skill có dạng `vskills:tdd`, không trùng với skill cùng tên từ nguồn khác.

### Mọi agent: npx (file nằm trên máy, sửa được)

```bash
npx @devlepdat/vskills                    # Claude Code   → ~/.claude/skills
npx @devlepdat/vskills -a antigravity     # Antigravity   → ~/.gemini/config/skills
npx @devlepdat/vskills -a agents          # Codex & khác  → ~/.agents/skills
npx @devlepdat/vskills -a all             # cả ba
```

Không dùng npm registry được? Cài thẳng từ GitHub: `npx github:lepdat/vskills` (nhận đủ tuỳ chọn).

<details>
<summary>Tuỳ chọn khác</summary>

```bash
npx @devlepdat/vskills -p                 # cài vào repo hiện tại thay vì thư mục home
npx @devlepdat/vskills -s tdd,grilling    # chỉ vài skill
npx @devlepdat/vskills --all              # thêm nhóm misc
npx @devlepdat/vskills --prefix vi-       # đổi thành /vi-tdd... để chạy song song bản tiếng Anh
npx @devlepdat/vskills -d ~/.cursor/skills  # thư mục tuỳ ý
npx @devlepdat/vskills list               # xem danh sách, cái nào đã cài
npx @devlepdat/vskills remove             # gỡ (chỉ gỡ skill do gói này cài)
npx @devlepdat/vskills --dry-run          # xem trước, không ghi gì
```

Installer không bao giờ ghi đè skill cùng tên do nguồn khác cài, trừ khi bạn thêm `--force`. Cập nhật: chạy lại lệnh cài.

</details>

### skills.sh

```bash
npx skills@latest add lepdat/vskills -a <agent>
```

Khi installer hỏi chọn skill, nhớ chọn `setup-skills`.

## Bắt đầu

1. Mở agent trong repo của bạn, chạy **`/setup-skills`** một lần. Nó hỏi issue tracker (GitHub, GitLab, file local...), label triage, nơi lưu tài liệu, và ngôn ngữ viết spec/ticket/PR.
2. Dùng như bình thường:

```text
/grilling        Hỏi vặn kế hoạch cho tới khi hết lỗ hổng
/to-spec         Chốt cuộc trò chuyện thành spec
/to-tickets      Chia spec thành ticket
/tdd             Viết test trước, red-green-refactor
/diagnosing-bugs Tìm nguyên nhân gốc của bug
/code-review     Review thay đổi theo chuẩn repo và theo spec
```

Không biết dùng skill nào? Gõ `/ask` và mô tả tình huống.

## Danh sách skill

### Engineering

| Skill | Làm gì |
|---|---|
| `ask` | Gợi ý skill hoặc luồng hợp với tình huống của bạn |
| `setup-skills` | Cấu hình repo: issue tracker, label, tài liệu, ngôn ngữ và giọng văn |
| `to-spec` | Tổng hợp cuộc trò chuyện thành spec, đăng lên issue tracker |
| `to-tickets` | Chia spec thành ticket kiểu tracer bullet, có khai báo phụ thuộc |
| `implement` | Code một phần việc theo spec hoặc ticket |
| `implement-spec` | Code toàn bộ kết quả của `/to-spec` và `/to-tickets` |
| `tdd` | Phát triển hướng test, red-green-refactor |
| `diagnosing-bugs` | Vòng chẩn đoán cho bug khó và regression hiệu năng |
| `code-review` | Review theo hai trục: chuẩn code của repo và đúng spec |
| `pr` | Viết body cho PR |
| `triage` | Phân loại, xác minh issue/PR từ bên ngoài, viết brief cho agent |
| `wayfinder` | Lập map quyết định cho khối việc quá lớn so với một phiên |
| `prototype` | Dựng bản thử dùng xong bỏ để trả lời câu hỏi thiết kế |
| `research` | Điều tra một câu hỏi từ nguồn đáng tin, ghi ra file Markdown |
| `domain-modeling` | Thống nhất thuật ngữ (`GLOSSARY.md`) và ghi ADR |
| `codebase-design` | Từ vựng thiết kế deep module, interface, seam |
| `improve-codebase-architecture` | Quét codebase tìm chỗ nên làm sâu, xuất báo cáo HTML |
| `retro` | Nhìn lại một phiên code |
| `wizard` | Tạo bash wizard dẫn người qua các bước chỉ người làm được |

### Productivity

| Skill | Làm gì |
|---|---|
| `grilling` | Hỏi vặn kế hoạch, quyết định, ý tưởng. Trong repo thì ghi thêm glossary và ADR |
| `grill-me` | Lối tắt: `/grilling nhanh`, chỉ hỏi, không ghi |
| `grill-with-docs` | Lối tắt: `/grilling docs`, hỏi và luôn ghi tài liệu |
| `handoff` | Nén phiên hiện tại thành tài liệu bàn giao cho agent khác |
| `teach` | Dạy một kỹ năng hay khái niệm ngay trong workspace |
| `to-questionnaire` | Biến một quyết định thành bảng câu hỏi cho người khác điền |
| `wait-what` | "Hả?": bắt agent giải thích lại đơn giản hơn |
| `writing-for-agents` | Viết skill, `AGENTS.md`, `CLAUDE.md` |

### Misc (không cài mặc định, thêm bằng `--all`)

| Skill | Làm gì |
|---|---|
| `git-guardrails-claude-code` | Hook chặn lệnh git nguy hiểm trong Claude Code |
| `setup-pre-commit` | Husky + lint-staged + typecheck + test trước mỗi commit |

## Tương thích

| Agent | Cách cài | Ghi chú |
|---|---|---|
| Claude Code | plugin hoặc `npx` | Hỗ trợ đầy đủ |
| Antigravity | `-a antigravity` | Skill dùng subagent chạy tuần tự |
| Codex | `-a agents` | Skill dùng subagent chạy tuần tự |
| Agent khác đọc `SKILL.md` | `-d <thư mục>` | Tuỳ agent |

## Ngôn ngữ và giọng văn

`/setup-skills` ghi vào `CLAUDE.md` (hoặc `AGENTS.md`) một khối `### Language & voice` mà mọi skill đều đọc:

- **Tài liệu** (spec, ticket, PR, ADR, glossary): tiếng Việt hoặc tiếng Anh. Repo mã nguồn mở quốc tế thì nên chọn tiếng Anh.
- **Trò chuyện**: tiếng Việt kiểu đồng nghiệp, xưng "mình", gọi "bạn", câu ngắn, vào thẳng việc.

Muốn đổi thì sửa thẳng khối đó.

Tên lệnh, tên file, code và label giữ tiếng Anh để các skill gọi nhau đúng. Thuật ngữ dịch theo [QUY-TAC-DICH.md](QUY-TAC-DICH.md).

## Đóng góp

Thấy câu sai nghĩa hay khó đọc? Sửa thẳng file `SKILL.md` và gửi PR. Xem [CONTRIBUTING.md](CONTRIBUTING.md).

## Giấy phép

[MIT](LICENSE). Ghi nhận mã nguồn bên thứ ba: [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
