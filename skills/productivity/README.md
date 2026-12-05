# Productivity

Công cụ workflow chung, không riêng cho code.

## User-invoked (người dùng gọi)

Chỉ gọi được khi bạn gõ tên chúng (Claude Code: `disable-model-invocation: true`; Codex: `policy.allow_implicit_invocation: false` trong `agents/openai.yaml`).

- **[handoff](./handoff/SKILL.md)**: Nén cuộc hội thoại hiện tại thành một tài liệu handoff để agent khác làm tiếp.
- **[teach](./teach/SKILL.md)**: Dạy người dùng một kỹ năng hoặc khái niệm mới qua nhiều buổi, dùng thư mục hiện tại làm workspace dạy học có trạng thái.
- **[to-questionnaire](./to-questionnaire/SKILL.md)**: Biến một quyết định bạn không tự trả lời được thành một bảng câu hỏi Markdown cho đúng người trả lời được (điền async, hoặc cùng điền trong một buổi họp).
- **[wait-what](./wait-what/SKILL.md)**: Bấm cái này ngay khi một tin nhắn không truyền đạt được. Agent nói lại nó kèm ngữ cảnh bạn đang thiếu, bằng ngôn ngữ đơn giản, dùng từ vựng trong `GLOSSARY.md` của bạn.

## Model-invoked (model tự gọi)

Model hoặc người dùng đều gọi được (description có nhiều cụm trigger để model tự với tới).

- **[grilling](./grilling/SKILL.md)**: Phỏng vấn người dùng không khoan nhượng về một kế hoạch, quyết định, hoặc ý tưởng cho đến khi mọi nhánh của cây thiết kế được giải quyết.
- **[writing-for-agents](./writing-for-agents/SKILL.md)**: Viết tài liệu cho agent: skill, AGENTS.md/CLAUDE.md, và mọi tài liệu agent với tới qua một con trỏ.
