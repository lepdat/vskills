# Quy tắc dịch bộ skill vskills

Mục tiêu: agent đọc skill bằng tiếng Việt vẫn hành xử **y hệt** bản gốc. Dịch nghĩa, không dịch chữ. Không thêm, không bớt, không "giải thích thêm" ý của tác giả.

## GIỮ NGUYÊN, không dịch

- Trường `name:` trong frontmatter (là tên lệnh `/tdd`, `/grilling`...). Tên thư mục, tên file.
- Mọi đường dẫn file và link markdown: `[tests.md](tests.md)` → chỉ dịch phần chữ hiển thị nếu là câu, giữ nguyên đích link. Tên file như `GLOSSARY.md`, `CONTEXT.md`, `docs/adr/`, `AGENTS.md`, `CLAUDE.md`.
- Code block, lệnh shell, tên hàm/biến, JSON/YAML key, regex, placeholder dạng `<...>`, `{...}`, `$VAR`.
- Tên skill khi được nhắc tới: `/to-spec`, `ask`, `setup-skills`...
- Chuỗi mà máy/công cụ so khớp: tên label GitHub (`needs-triage`, `ready-for-agent`...), tên trường, từ khoá trạng thái, tiêu đề section mà skill khác tham chiếu theo đúng chữ. Nếu một tiêu đề được skill/file khác trỏ tới bằng tên, giữ tiếng Anh rồi thêm nghĩa Việt trong ngoặc, ví dụ `## Out of scope (Ngoài phạm vi)`.
- Tên riêng, tên sách, trích dẫn có nguồn (dịch câu trích, giữ tên tác giả/sách).

## Thuật ngữ: giữ tiếng Anh (dev Việt dùng hằng ngày)

spec, ticket, issue, PR, commit, branch, merge, rebase, diff, test, unit test, integration test, mock, refactor, interface, module, seam, deep module, shallow module, adapter, prototype, repo, codebase, agent, subagent, skill, prompt, frontmatter, hook, CLI, API, ADR, glossary (lần đầu: "glossary (bảng thuật ngữ)"), domain, bug, debug, regression, red-green-refactor, TDD, HITL, AFK, tracker, label, triage, backlog, handoff, context window, token.

## Thuật ngữ: dịch thống nhất

| Tiếng Anh | Tiếng Việt |
|---|---|
| user | người dùng |
| the agent / you (agent) | bạn (agent) |
| behavior | hành vi |
| implementation details | chi tiết cài đặt |
| requirement | yêu cầu |
| acceptance criteria | tiêu chí nghiệm thu |
| out of scope | ngoài phạm vi |
| trade-off | đánh đổi |
| constraint | ràng buộc |
| decision | quyết định |
| grill / grilling | hỏi vặn (giữ "grill" khi là tên lệnh/trigger) |
| feedback loop | vòng phản hồi |
| vertical slice | lát cắt dọc |
| tracer bullet | tracer bullet (đạn vạch đường) — lần đầu kèm nghĩa |
| deepening | làm sâu (module) |
| stress-test | thử lửa |
| reproduce / repro | tái hiện |
| root cause | nguyên nhân gốc |

## Trường `description:` trong frontmatter

Đây là thứ agent dùng để quyết định có gọi skill hay không. Dịch sang tiếng Việt, nhưng **giữ nguyên các cụm trigger trong ngoặc kép** của bản gốc (ví dụ `"diagnose"`, `"red-green-refactor"`, `"grill me"`) và **thêm** trigger tiếng Việt tương đương ngay sau, ví dụ: `Dùng khi người dùng nói "diagnose"/"debug this" hoặc "debug giúp", "tìm lỗi", hoặc báo cái gì đó hỏng/văng lỗi/chậm.`
Giữ description một dòng, giữ cấu trúc YAML hợp lệ (nếu có dấu `:` hay ký tự đặc biệt thì bọc cả chuỗi trong ngoặc kép như bản gốc làm).

## File `agents/openai.yaml`

Dịch `display_name` nếu là cụm mô tả (giữ nếu là tên riêng/viết tắt như "TDD"), dịch `short_description`. Giữ key và cấu trúc.

## Script (`.sh`, `.cjs`, `.mjs`)

Không đổi logic. Chỉ dịch comment và chuỗi in ra cho người đọc (echo/printf) nếu chắc chắn không bị chương trình khác parse. Khi nghi ngờ thì để nguyên.

## Giọng văn

- Câu mệnh lệnh ngắn, thẳng, giống bản gốc. Không "vui lòng", không "hãy nhớ rằng" thừa.
- Văn phong kỹ thuật tự nhiên, như dev Việt viết cho nhau. Tránh dịch máy kiểu "điều này là quan trọng để...".
- Giữ nguyên định dạng markdown: heading level, list, bảng, in đậm, blockquote, số thứ tự.
- Giữ nguyên ví dụ minh hoạ nhưng dịch phần lời thoại/ngôn ngữ tự nhiên trong ví dụ (trừ khi ví dụ là code hay chuỗi máy đọc).
