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
