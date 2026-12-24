---
name: implement
description: "Cài đặt một phần công việc dựa trên một spec hoặc một bộ ticket."
disable-model-invocation: true
---

Cài đặt phần việc mà người dùng mô tả trong spec hoặc ticket.

Nếu người dùng đưa vào một tham chiếu ticket, lấy nó (cùng spec của nó, nếu có) từ issue tracker và nêu tiêu đề của nó trước khi bắt đầu. Nếu tham chiếu không rõ ràng, hỏi lại.

Gọi Skill tool với "tdd" bất cứ khi nào có thể, tại các seam đã thống nhất từ trước.

Chạy typecheck thường xuyên, chạy từng file test riêng lẻ thường xuyên, và chạy toàn bộ test suite một lần ở cuối.

Xong việc thì commit công việc vào branch hiện tại.

Sau đó gọi Skill tool với "code-review" để review mọi commit đã tạo trong phiên này. Commit các bản sửa chồng lên trên.

## Báo cáo cuối

Kết thúc bằng một báo cáo tối đa 5 dòng, đọc hiểu được mà không cần xem lại phần trên:

- **Xong:** người dùng giờ có được gì, và test qua hay fail.
- **Còn:** việc chưa làm, lỗi chưa sửa, ticket kế tiếp. Không còn gì thì ghi "không".
- **Cần bạn:** quyết định hoặc thao tác chỉ người dùng làm được. Không có thì ghi "không".

Báo cáo này thay cho việc chép lại báo cáo hai trục của `code-review`: chỉ nêu phát hiện chưa sửa, ở dòng **Còn**. Test fail, bước bị bỏ qua và rủi ro mất dữ liệu luôn phải có mặt. Danh sách commit, file và chi tiết kỹ thuật chỉ đưa ra khi người dùng hỏi.
