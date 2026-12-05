# Định dạng Learning Record

Learning record (hồ sơ học tập) nằm trong `./learning-records/` và đánh số tuần tự: `0001-slug.md`, `0002-slug.md`, v.v. Tạo thư mục theo kiểu lười: chỉ khi record đầu tiên được viết.

Chúng là bản tương đương ADR trong việc dạy: ghi lại bài học không hiển nhiên, insight then chốt, và kiến thức nền người dùng đã khai sẽ định hướng các buổi sau. Chúng được dùng để xác định vùng phát triển gần (zone of proximal development).

## Template

```md
# {Tiêu đề ngắn về điều đã học được hoặc đã xác lập}

{1-3 câu: đã học được gì (hoặc kiến thức nền nào đã được xác lập), và vì sao nó quan trọng với các buổi sau.}
```

Toàn bộ định dạng chỉ có vậy. Một learning record có thể chỉ là một đoạn văn. Giá trị nằm ở việc ghi lại _rằng_ điều này giờ đã biết và _vì sao_ nó thay đổi thứ cần dạy tiếp, không nằm ở việc điền đủ các mục.

## Các mục tuỳ chọn

Chỉ thêm khi chúng thật sự có giá trị. Đa số record không cần.

- Frontmatter **Status** (`active | superseded by LR-NNNN`): hữu ích khi một hiểu biết trước đó hoá ra sai và bị thay thế.
- **Evidence** (Bằng chứng): người dùng đã chứng tỏ hiểu biết bằng cách nào (trả lời được một câu hỏi, hoàn thành một bài tập, dẫn ra kinh nghiệm trước đó). Hữu ích khi khẳng định có thể bị xem lại.
- **Implications** (Hệ quả): điều này mở ra hoặc loại bỏ gì cho các buổi sau. Đáng ghi khi không hiển nhiên.

## Đánh số

Quét `./learning-records/` tìm số lớn nhất hiện có rồi cộng một.

## Khi nào viết learning record

Viết một record khi có bất kỳ điều nào sau đây đúng:

1. **Người dùng đã chứng tỏ hiểu thật sự một thứ không tầm thường**: không chỉ là đã tiếp xúc, mà có bằng chứng họ dùng được khái niệm đúng cách. Điều này đặt một mức sàn mới cho thứ cần dạy tiếp.
2. **Người dùng khai kiến thức nền đã có**: "Tôi biết X rồi." Ghi lại để các buổi sau không dạy lại. Ghi cả _độ sâu_ họ tự nhận.
3. **Một hiểu lầm đã được sửa**: trước đây người dùng tin một điều sai và giờ đã thấy vì sao. Loại này giá trị cao: chúng dự báo những chỗ vấp sắp tới ở các chủ đề liên quan.
4. **Mission dịch chuyển theo quá trình học**: người dùng phát hiện mình quan tâm đến một thứ khác với họ tưởng. Link chéo tới [[MISSION.md]] và cập nhật nó.

### Những gì _không_ đủ điều kiện

- Nội dung chỉ mới được đề cập. Đề cập không phải là học. Đợi có bằng chứng.
- Bất cứ thứ gì đã được ghi ngắn gọn trong [[GLOSSARY.md]] dưới dạng định nghĩa thuật ngữ. Không lặp lại.
- Nhật ký hoạt động từng buổi. Learning record không phải nhật ký: chúng là insight đủ nặng để ra quyết định.

## Thay thế

Khi một record sau mâu thuẫn với record trước (hiểu biết của người dùng sâu hơn hoặc được sửa lại), đánh dấu record cũ `Status: superseded by LR-NNNN` thay vì xoá nó. Lịch sử hiểu biết đã tiến hoá thế nào bản thân nó là tín hiệu hữu ích.
