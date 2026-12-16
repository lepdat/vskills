---
name: implement-spec
description: "Triển khai thành code kết quả của /to-spec và /to-tickets."
disable-model-invocation: true
---

Bạn đã được cung cấp một spec. Spec này lẽ ra phải có các ticket đi kèm, mô tả cách triển khai spec.

Issue tracker lẽ ra đã được cung cấp cho bạn. Nếu chưa, bảo người dùng chạy `/setup-skills`.

Mục tiêu là toàn bộ spec được triển khai trên một **integration branch** duy nhất, với mọi ticket được giải quyết theo đúng cách issue tracker đóng việc.

Các ticket không phải một danh sách các bước. Chúng là một **task graph** với các quan hệ chặn giữa chúng. Điều đó có nghĩa là luôn có một **frontier** gồm các ticket sẵn sàng để nhận làm.

Giao mọi việc tay chân, kể cả debug, cho subagent, mỗi cái khởi chạy với một context window mới.

Giao tiếp tới và từ các subagent nên thưa thớt. Giao tiếp chủ yếu qua **context pointer**: trỏ tới spec, ticket, ghi chú research và các commit trước đó. Đừng lặp lại thông tin đã có sẵn qua pointer.

**Implementer subagent** nên được chạy nền khi có thể để đạt độ song song tối đa.

## Các bước

1. Đọc spec và các ticket để hiểu task graph.

2. (tuỳ chọn) Dùng một **exploration subagent** để thực hiện mọi việc khám phá mà các ticket cần - các file liên quan trong codebase hoặc tài liệu bên ngoài. Đảm bảo exploration subagent lưu được file - nó nên lưu ghi chú markdown vào một thư mục nằm ngoài repo, mà mọi subagent sau này đều truy cập được. Nhờ vậy **implementer subagent** tập trung vào triển khai thay vì khám phá.

3. Tạo integration branch. Nếu issue tracker đóng việc qua PR, hoặc người dùng yêu cầu, mở một draft PR sau lần merge đầu tiên ở bước 5 (một branch chưa có commit nào đi trước main thì không mở PR được), đánh dấu là đóng spec và các ticket.

4. Dùng một **implementer subagent** mới cho từng ticket, mỗi cái trong worktree riêng trên branch riêng. Mỗi implementer subagent:
   - xác nhận worktree của nó dựa trên integration branch trước khi bắt đầu, và reset về đó nếu không phải;
   - gọi Skill tool với `tdd` để xây ticket;
   - merge đầu mút (tip) của integration branch vào branch của mình trước khi báo xong

5. Khi một **implementer subagent** hoàn thành, merge công việc của nó vào integration branch bằng một **merger subagent**.

6. Nếu việc này làm thay đổi **frontier** các ticket đang sẵn sàng, khởi chạy thêm **implementer subagent** để làm các ticket mới. Cách này cho độ song song tối đa.

7. Khi mọi ticket đã xong, gọi Skill tool với `code-review` trên integration branch. Sửa mọi vấn đề mà code review nêu ra trong một **implementer subagent** mới duy nhất.

8. Nếu có draft PR, viết lại body của nó (giữ các tham chiếu đóng issue), đăng các báo cáo của code review thành comment trên PR, rồi đánh dấu nó sẵn sàng để review. Nếu không, giải quyết từng ticket theo cách issue tracker đóng việc, và báo lại integration branch.

9. Dọn sạch mọi worktree của **implementer subagent**.
