---
name: handoff
description: Nén cuộc hội thoại hiện tại thành một tài liệu handoff để agent khác tiếp nhận.
argument-hint: "Phiên tiếp theo sẽ dùng để làm gì?"
disable-model-invocation: true
---

Viết một tài liệu handoff tóm tắt cuộc hội thoại hiện tại để một agent mới có thể làm tiếp. Lưu vào thư mục tạm của hệ điều hành người dùng (`$TMPDIR`, nếu không có thì `/tmp`; `%TEMP%` trên Windows) - không phải workspace hiện tại.

Mở đầu tài liệu bằng ngày giờ bạn viết nó, và dặn agent tiếp theo rằng mọi điều ghi trong đó đúng tại thời điểm ấy nhưng có thể đã thay đổi: kiểm tra lại mọi trạng thái (branch, PR, issue) trước khi hành động dựa trên nó.

Thêm một mục "suggested skills" (skill đề xuất) vào tài liệu, gọi tên những skill mà agent tiếp theo nên gọi bằng Skill tool.

Không lặp lại nội dung đã được ghi trong các artifact khác (spec, kế hoạch, ADR, issue, commit, diff). Tham chiếu chúng bằng đường dẫn hoặc URL thay vào đó.

Che đi mọi thông tin nhạy cảm, như API key, mật khẩu, hoặc thông tin định danh cá nhân.

Nếu người dùng truyền tham số, coi đó là mô tả về việc phiên tiếp theo sẽ tập trung vào và điều chỉnh tài liệu cho phù hợp.
