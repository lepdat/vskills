---
name: retro
description: "Thực hiện một buổi retrospective (nhìn lại) cho một phiên code."
disable-model-invocation: true
---

Người dùng đã yêu cầu một buổi **retrospective**. Bạn đang đề xuất các cải thiện cho **môi trường** của coding agent để những lần chạy sau tốt hơn.

## Các bước

1. Gọi Skill tool với `writing-for-agents` để lấy hướng dẫn văn phong cho các file định hướng.

2. Đọc nguồn gốc của phiên mà người dùng chỉ định. Việc này có thể nghĩa là tìm trong log phiên trên máy này. Nếu người dùng không chỉ định phiên nào, mặc định là phiên hiện tại.

3. Tìm các ứng viên cần cải thiện theo những nhóm sau.

- **Điều hướng**: agent có dễ tìm ra đúng file không? Có phụ thuộc ngầm giữa các file không? Một **navigation pointer** (con trỏ điều hướng) có giúp dễ hơn không? _Dùng khi_ phiên mất nhiều thời gian để tìm một mẩu thông tin.
- **Kiểm tra tự động**: có kiểm tra tự động nào bắt được các lỗi agent đã mắc không? Lint, kiểm tra kiểu, test, linter cho hệ thống file? Đọc lệnh kiểm tra sẵn có của repo trước (các script `lint`/`check` trong `package.json`/build tool, workflow CI), để phát hiện là một kiểm tra đã có nhưng chưa được nối vào hoặc đang hỏng âm thầm, chứ không phải phát minh lại. Một repo không có **guardrail** nào (không có pre-commit hook và không có job CI chạy lệnh lint/typecheck/test) tự nó đã là một phát hiện: repo không lint là một cơ hội bị bỏ lỡ thường trực, không phải một mặc định trung tính. _Dùng khi_ agent mắc một lỗi mà kiểm tra tự động lẽ ra đã bắt được, hoặc repo hoàn toàn không có guardrail.
- **Coding standards**: có nên giao cho **reviewer agent** một quy tắc mới để thực thi không? Có quy tắc hiện có nào nên bỏ hoặc làm rõ không? Phân loại vi phạm trước: vi phạm **máy móc** (một mẫu cú pháp cố định, một API bị cấm, một dạng import, một quy tắc về vị trí file) thì làm kiểm tra tất định, chấm hết: một rule tuỳ chỉnh trong linter của chính repo, một pre-commit hook mới, hoặc một job CI mới, cái nào rẻ nhất theo ngôn ngữ và guardrail hiện có của repo. Mặc định là xây kiểm tra thay vì viết quy tắc. Chỉ dành `CODING_STANDARDS.md` cho các trường hợp thật sự cần **phán đoán** (nhất quán giữa nhiều file, "khớp với phong cách xung quanh", bất cứ thứ gì không guardrail nào thay thế được). _Dùng khi_ reviewer agent không bắt được một lỗi.
- **AGENTS.md toàn cục**: có chỉ dẫn định hướng nào nên chuyển sang coding standards (hoặc kiểm tra tự động) không? _Dùng khi_ file AGENTS.md đặc biệt lớn - trong repo HOẶC ở phạm vi toàn cục của người dùng.
- **Tiết kiệm tool**: agent có gọi tool tốn kém mà có thể tinh gọn không? Có tooling tuỳ chỉnh nào (CLI, MCP) đặc biệt tốn token không? _Dùng khi_ agent gọi một tool tốn kém.
- **Chỉ dẫn vô tác dụng (no-op)**: tìm các chỉ dẫn trong file định hướng không làm thay đổi hành vi của agent. _Dùng khi_ các file định hướng lớn và cồng kềnh.
- **Tiếp cận thông tin**: tìm cơ hội tăng khả năng tiếp cận thông tin của agent. Tee log của dev server, quyền chỉ đọc vào dịch vụ bên thứ ba. _Dùng khi_ một mẩu thông tin then chốt không có sẵn cho agent.

4. Trình bày các ứng viên này cho người dùng, theo thứ tự mức độ nghiêm trọng.

## Tham khảo

### Triển khai và review

Nhớ rằng mọi công việc đều đi qua hai giai đoạn: triển khai và review. Agent triển khai chịu **áp lực context** lớn nhất. Nó chịu trách nhiệm khám phá, viết code và debug các lỗi.

Agent review chịu áp lực context nhỏ nhất - nó nhận một diff, nên không cần khám phá. Nó thường không cần viết code hay debug.

Điều này có nghĩa là agent review nên chịu trách nhiệm áp đặt coding standards, chứ không phải agent triển khai.

### Các file

Bạn có quyền truy cập vài file trong repo:

- `CLAUDE.md`/`AGENTS.md`: các file này được đẩy vào context window của mọi agent làm việc trong repo. Chúng nên được dùng cực kỳ tiết kiệm, thường chỉ cho **navigation pointer** tới các file khác.
- `CODING_STANDARDS.md`: file này được đọc trong lúc review, không phải lúc triển khai. Thêm **navigation pointer** tới các thư mục docs nếu file standards dài quá 1.000 dòng.
- Docs: dùng docs làm file tham khảo, được các file khác trỏ tới. Tìm docs có sẵn trước khi viết cái mới.
- Skill: dùng skill cho docs (vì description của chúng được đưa vào context window của agent), hoặc cho các lệnh do người dùng gọi. Làm theo lời khuyên trong skill `writing-for-agents`.
