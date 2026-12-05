---
name: prototype
description: Dựng một prototype dùng xong bỏ để trả lời một câu hỏi thiết kế. Dùng khi người dùng muốn kiểm tra nhanh xem một state model hay logic có ổn không, hoặc muốn khám phá giao diện (UI) nên trông thế nào.
---

# Prototype

Prototype là **code dùng xong bỏ để trả lời một câu hỏi**. Câu hỏi quyết định hình dạng của nó.

## Chọn nhánh

Xác định câu hỏi nào đang được trả lời, dựa vào prompt của người dùng, code xung quanh, hoặc hỏi nếu người dùng đang có mặt:

- **"Logic / state model này có ổn không?"** → [LOGIC.md](LOGIC.md). Dựng một file HTML duy nhất có thể chia sẻ (các nút bấm tự do cộng các lượt chạy có hướng dẫn chia theo tab) để đẩy state machine qua những trường hợp khó suy luận trên giấy, và một người không phải dev cũng điều khiển được.
- **"Cái này nên trông thế nào?"** → [UI.md](UI.md). Tạo vài biến thể UI khác biệt triệt để trên một route duy nhất, chuyển qua lại bằng một search param trên URL và một thanh nổi ở đáy màn hình.

Hai nhánh tạo ra những sản phẩm rất khác nhau, nên chọn sai là phí toàn bộ prototype. Nếu câu hỏi thực sự mơ hồ và không liên lạc được người dùng, mặc định chọn nhánh khớp hơn với code xung quanh (một module backend → logic; một trang hay component → UI) và ghi rõ giả định đó ở đầu prototype.

## Quy tắc áp dụng cho cả hai

1. **Dùng xong bỏ ngay từ ngày đầu, và đánh dấu rõ như vậy.** Đặt code prototype gần chỗ nó sẽ thực sự được dùng (cạnh module hay trang mà nó đang làm prototype cho) để ngữ cảnh rõ ràng, nhưng đặt tên sao cho người đọc lướt cũng thấy đây là prototype, không phải code production. Với các route UI dùng xong bỏ, tuân theo quy ước routing mà dự án đang dùng; đừng chế ra cấu trúc cấp cao nhất mới.
2. **Chạy dễ như ăn kẹo.** Một prototype UI khởi động bằng một lệnh trong task runner của dự án: `pnpm <name>`, `python <path>`, `bun <path>`, v.v. Một demo logic là một file HTML duy nhất người dùng nhấp đúp là mở. Cách nào thì cũng không cần suy nghĩ gì để khởi động.
3. **Mặc định không lưu trữ bền (persistence).** State sống trong bộ nhớ. Persistence là thứ prototype đang _kiểm tra_, không phải thứ nó nên phụ thuộc vào. Nếu câu hỏi liên quan rõ ràng đến database, dùng một DB nháp hoặc một file local có tên rõ ràng kiểu "PROTOTYPE, wipe me".
4. **Bỏ qua phần trau chuốt.** Không test, không xử lý lỗi ngoài mức đủ để prototype _chạy được_, không abstraction. Mục đích là học được điều gì đó thật nhanh.
5. **Phơi state ra.** Sau mỗi hành động (logic) hoặc mỗi lần chuyển biến thể (UI), in ra hoặc render toàn bộ state liên quan để người dùng thấy cái gì đã thay đổi.
6. **Lưu lại khi xong.** Đưa mọi quyết định đã được kiểm chứng vào code thật, rồi lưu chính prototype lại như một **nguồn sơ cấp (primary source)**: commit nó lên một branch dùng xong bỏ, nằm ngoài main, và để lại một con trỏ ngữ cảnh tới branch đó trên issue triển khai. Lưu cả câu trả lời nữa (kết luận và câu hỏi mà nó đã giải quyết) trong issue hoặc trong một commit. Branch main chỉ giữ quyết định đã được kiểm chứng.
