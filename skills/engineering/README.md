# Engineering

Những skill tôi dùng hằng ngày cho công việc code.

## User-invoked (người dùng gọi)

Chỉ dùng được khi bạn gõ tên chúng (Claude Code: `disable-model-invocation: true`; Codex: `policy.allow_implicit_invocation: false` trong `agents/openai.yaml`).

- **[ask](./ask/SKILL.md)**: Hỏi skill hoặc luồng nào hợp với tình huống của bạn. Một bộ định tuyến cho các skill do người dùng gọi trong repo này.
- **[triage](./triage/SKILL.md)**: Đưa issue đi qua một state machine gồm các vai trò triage.
- **[improve-codebase-architecture](./improve-codebase-architecture/SKILL.md)**: Quét codebase tìm cơ hội làm sâu module, trình bày chúng thành một báo cáo HTML trực quan, rồi hỏi vặn kỹ cái bạn chọn.
- **[setup-skills](./setup-skills/SKILL.md)**: Cấu hình repo này cho các skill engineering (issue tracker, label triage, bố cục tài liệu domain). Chạy một lần cho mỗi repo.
- **[to-spec](./to-spec/SKILL.md)**: Biến cuộc trò chuyện hiện tại thành một spec và đăng nó lên issue tracker.
- **[to-tickets](./to-tickets/SKILL.md)**: Chia bất kỳ kế hoạch, spec hay cuộc trò chuyện nào thành một bộ ticket kiểu tracer bullet (đạn vạch đường), mỗi ticket khai báo các cạnh chặn (blocking edge) của nó, dưới dạng văn bản trong file local hoặc dưới dạng link chặn gốc trên một tracker thật.
- **[implement](./implement/SKILL.md)**: Xây phần việc mà một spec hoặc bộ ticket mô tả, chạy `/tdd` ở các seam đã thống nhất trước và chốt lại bằng `/code-review` trước khi commit.
- **[implement-spec](./implement-spec/SKILL.md)**: Cài đặt cả một spec trên một integration branch. Xử lý các ticket như một đồ thị task, chạy các subagent cài đặt trên toàn bộ biên đã sẵn sàng để song song tối đa, rồi chốt lại bằng `/code-review`.
- **[wayfinder](./wayfinder/SKILL.md)**: Lên kế hoạch cho một khối việc khổng lồ (nhiều hơn sức chứa của một phiên agent) thành một bản đồ dùng chung gồm các ticket quyết định trên issue tracker, giải quyết từng cái một cho đến khi đường tới đích rõ ràng.
- **[retro](./retro/SKILL.md)**: Đề xuất cải thiện môi trường của coding agent (điều hướng, kiểm tra tự động, chuẩn code, file định hướng, công cụ) sau một phiên làm việc, nặng nhất trước.

## Model-invoked (model tự gọi)

Model hoặc người dùng đều gọi được (cụm trigger phong phú để model có thể tự tìm tới).

- **[prototype](./prototype/SKILL.md)**: Dựng một prototype dùng xong bỏ để trả lời một câu hỏi thiết kế: một file HTML duy nhất chia sẻ được cho state/logic, hoặc vài biến thể UI bật/tắt qua lại được.

- **[diagnosing-bugs](./diagnosing-bugs/SKILL.md)**: Vòng chẩn đoán có kỷ luật cho bug khó và regression hiệu năng: dựng vòng phản hồi chuyển đỏ với đúng bug này → thu nhỏ → đặt giả thuyết → gắn instrument → sửa → regression test.
- **[research](./research/SKILL.md)**: Tra một câu hỏi dựa trên nguồn gốc đáng tin cậy và ghi lại kết quả thành một file Markdown có trích nguồn trong repo, chạy dưới dạng background agent.
- **[tdd](./tdd/SKILL.md)**: Phát triển hướng test với vòng red-green-refactor. Xây tính năng hoặc sửa bug theo từng lát cắt dọc một.
- **[domain-modeling](./domain-modeling/SKILL.md)**: Chủ động xây và mài sắc domain model của dự án bằng cách chất vấn thuật ngữ, thử lửa bằng các kịch bản, và cập nhật `GLOSSARY.md` cùng các ADR ngay trong lúc làm.
- **[codebase-design](./codebase-design/SKILL.md)**: Kỷ luật và bộ từ vựng dùng chung để thiết kế deep module: interface nhỏ, seam sạch, test được qua interface.
- **[code-review](./code-review/SKILL.md)**: Review hai trục trên diff tính từ một mốc cố định: **Standards** (có theo chuẩn code của repo không, cộng thêm baseline code smell của Fowler?) và **Spec** (có cài đặt trung thành issue/spec gốc không?), chạy dưới dạng các sub-agent song song.
- **[pr](./pr/SKILL.md)**: Hình dạng mà phần body của một pull request nên có: phần tóm tắt là hình ảnh nhỏ nhất làm rõ thay đổi, bằng chứng trước/sau cho thấy nó chạy, và đánh giá độ nguy hiểm khi merge (cửa một chiều hay hai chiều, cộng với phạm vi ảnh hưởng).
- **[wizard](./wizard/SKILL.md)**: Sinh một bash wizard tương tác dẫn con người qua những bước chỉ họ làm được: cấp phát hạ tầng, cài credential hoặc secret cho CI, đi qua một dashboard bên thứ ba lạ lẫm, hoặc chạy một lần migration hay cutover.
