# vskills — skill tiếng Việt cho agent lập trình

Bộ skill tiếng Việt cho Claude Code, Codex và mọi agent đọc được định dạng Agent Skills.

Các skill nhỏ, dễ chỉnh và ghép được với nhau, giúp agent làm việc kỹ thuật cho tử tế thay vì "vibe coding": hỏi vặn kế hoạch trước khi code, biến ý tưởng thành spec và ticket, TDD, tìm nguyên nhân gốc của bug, code review, xây domain model.

## Cài đặt (30 giây)

Chọn **một** cách cho mỗi agent. Cài cả hai thì mỗi skill xuất hiện hai lần.

### Cách 1: npx (Claude Code, Codex, agent khác — file chỉnh được)

```bash
npx vskills
```

Chưa có trên npm thì cài thẳng từ GitHub: `npx github:lepdat/vskills` (nhận đủ các tuỳ chọn bên dưới).

Mặc định cài 25 skill chính vào `~/.claude/skills`. Một số biến thể:

```bash
npx vskills -p                     # cài vào repo hiện tại (./.claude/skills)
npx vskills -a agents              # Codex và agent khác (~/.agents/skills)
npx vskills -a all                 # cả hai
npx vskills -s tdd,grilling        # chỉ vài skill
npx vskills --all                  # thêm nhóm misc
npx vskills --prefix vi-           # đổi tên thành /vi-tdd... để dùng song song bản tiếng Anh
npx vskills -d ~/.cursor/skills    # thư mục tuỳ ý
npx vskills list                   # xem danh sách, cái nào đã cài
npx vskills remove                 # gỡ (chỉ gỡ skill do gói này cài)
```

Cập nhật: chạy lại `npx vskills@latest`. Installer không bao giờ ghi đè skill cùng tên do nguồn khác cài, trừ khi bạn thêm `--force`.

### Cách 2: plugin Claude Code (tự cập nhật)

```bash
claude plugin marketplace add lepdat/vskills
claude plugin install vskills@vskills
```

Skill sẽ có dạng `vskills:tdd`, nên không trùng với skill cùng tên từ nguồn khác.

### Cách 3: skills.sh

```bash
npx skills@latest add lepdat/vskills -a <agent>
```

Khi installer hỏi chọn skill, nhớ chọn `setup-skills`.

## Sau khi cài

1. Trong repo của bạn, chạy `/setup-skills` một lần. Nó hỏi bạn dùng issue tracker nào (GitHub, GitLab, file local...), dùng label gì khi triage, lưu tài liệu ở đâu, và **viết spec/ticket/PR bằng tiếng Việt hay tiếng Anh**.
2. Xong. Gõ `/grilling`, `/to-spec`, `/tdd`, `/diagnosing-bugs`... như bình thường.

## Ngôn ngữ và giọng văn

`/setup-skills` ghi vào `CLAUDE.md` (hoặc `AGENTS.md`) một khối `### Language & voice`. Agent đọc khối này ở mọi phiên, nên mọi skill đều theo:

- **Tài liệu** (spec, ticket, PR, ADR, glossary): tiếng Việt hoặc tiếng Anh, tuỳ bạn chọn. Repo mã nguồn mở quốc tế thì chọn tiếng Anh.
- **Trò chuyện**: tiếng Việt kiểu đồng nghiệp, xưng "mình", gọi "bạn", câu ngắn, vào thẳng việc.

Muốn đổi thì sửa thẳng khối đó, không cần chạy lại setup.

## `/grilling`: một lệnh cho mọi kiểu hỏi vặn

- Đang ở trong repo: vừa hỏi vừa ghi thuật ngữ vào `GLOSSARY.md` và quyết định vào ADR.
- Không có repo (mài kế hoạch, bài viết, ý tưởng): chỉ hỏi, không ghi gì.
- Ép chế độ: `/grilling docs` (luôn ghi) hoặc `/grilling nhanh` (không ghi).

## Danh sách skill

**Engineering:** `ask`, `code-review`, `codebase-design`, `diagnosing-bugs`, `domain-modeling`, `implement`, `implement-spec`, `improve-codebase-architecture`, `pr`, `prototype`, `research`, `retro`, `setup-skills`, `tdd`, `to-spec`, `to-tickets`, `triage`, `wayfinder`, `wizard`

**Productivity:** `grilling`, `handoff`, `teach`, `to-questionnaire`, `wait-what`, `writing-for-agents`

**Misc** (không cài mặc định): `git-guardrails-claude-code`, `setup-pre-commit`

Gõ `npx vskills list` để xem mô tả từng skill.

## Quy ước ngôn ngữ

- Tên skill (lệnh `/...`), tên file, đường dẫn, code, tên label và các tiêu đề mà skill khác đọc theo chữ: **giữ nguyên tiếng Anh**, để các skill vẫn gọi nhau đúng.
- Thuật ngữ dev Việt quen dùng (spec, ticket, PR, seam, deep module, TDD...) giữ tiếng Anh; còn lại dịch thống nhất theo [QUY-TAC-DICH.md](QUY-TAC-DICH.md).
- Description của skill có trigger cả tiếng Anh lẫn tiếng Việt, nên agent nhận cả "debug this" lẫn "tìm lỗi giúp".

Thấy câu nào sai nghĩa hay khó đọc, sửa thẳng file `SKILL.md` tương ứng và gửi PR.

## Phát hành (cho người duy trì)

```bash
npm test                 # kiểm tra frontmatter + installer
npm pack --dry-run       # xem file sẽ lên npm
npm publish              # cần đăng nhập npm (npm login)
```

Đẩy repo lên GitHub với tên `vskills` để cách 2 và 3 chạy được.

## Giấy phép

MIT, xem [LICENSE](LICENSE). Ghi nhận mã nguồn bên thứ ba: [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
