# Kho kiến thức Out-of-Scope

Thư mục `.out-of-scope/` trong một repo lưu bản ghi lâu dài về các yêu cầu tính năng bị từ chối. Nó phục vụ hai mục đích:

1. **Trí nhớ tổ chức**: vì sao một tính năng bị từ chối, để lập luận không bị mất khi issue bị đóng
2. **Chống trùng lặp**: khi một issue mới tới khớp với một lần từ chối trước, skill có thể đưa ra quyết định cũ thay vì tranh cãi lại từ đầu

## Cấu trúc thư mục

```
.out-of-scope/
├── dark-mode.md
├── plugin-system.md
└── graphql-api.md
```

Mỗi **khái niệm** một file, không phải mỗi issue một file. Nhiều issue yêu cầu cùng một thứ được gom vào một file.

## Định dạng file

File nên được viết theo văn phong thoải mái, dễ đọc, giống một tài liệu thiết kế ngắn hơn là một bản ghi database. Dùng đoạn văn, code mẫu và ví dụ để lập luận rõ ràng và hữu ích cho người lần đầu gặp nó.

```markdown
# Dark Mode

Dự án này không hỗ trợ dark mode hay theme cho người dùng.

## Vì sao việc này nằm ngoài phạm vi

Pipeline render giả định một bảng màu duy nhất được định nghĩa trong
`ThemeConfig`. Hỗ trợ nhiều theme sẽ đòi hỏi:

- Một theme context provider bọc toàn bộ cây component
- Phân giải style theo theme cho từng component
- Một tầng lưu trữ cho lựa chọn theme của người dùng

Đây là một thay đổi kiến trúc đáng kể, không khớp với trọng tâm của dự án
là soạn nội dung. Theme là mối quan tâm của các bên dùng phía sau, những
người nhúng hoặc phân phối lại đầu ra.

```ts
// ThemeConfig hiện tại không được thiết kế để đổi theme lúc runtime:
interface ThemeConfig {
  colors: ColorPalette; // một bảng màu duy nhất, chốt lúc build
  fonts: FontStack;
}
```

## Các lần yêu cầu trước

- #42: "Thêm hỗ trợ dark mode"
- #87: "Theme ban đêm cho người khiếm thị"
- #134: "Tuỳ chọn theme tối"
```

### Đặt tên file

Dùng một tên kebab-case ngắn, mô tả đúng khái niệm: `dark-mode.md`, `plugin-system.md`, `graphql-api.md`. Tên phải đủ dễ nhận ra để ai lướt qua thư mục cũng hiểu cái gì đã bị từ chối mà không cần mở file.

### Viết lý do

Lý do phải có thực chất: không phải "chúng tôi không muốn cái này" mà là vì sao. Lý do tốt tham chiếu tới:

- Phạm vi hoặc triết lý dự án ("Dự án này tập trung vào X; theme là chuyện của phía sau")
- Ràng buộc kỹ thuật ("Hỗ trợ cái này cần Y, mà Y xung đột với kiến trúc Z của chúng tôi")
- Quyết định chiến lược ("Chúng tôi chọn dùng A thay vì B vì...")

Lý do phải bền vững. Tránh tham chiếu hoàn cảnh tạm thời ("giờ chúng tôi bận quá"); đó không phải từ chối thật, đó là hoãn lại.

## Khi nào kiểm tra `.out-of-scope/`

Trong lúc triage (Bước 1: Thu thập context), đọc mọi file trong `.out-of-scope/`. Khi đánh giá một issue mới:

- Kiểm tra xem yêu cầu có khớp với một khái niệm out-of-scope đã có không
- So khớp theo độ giống về khái niệm, không theo từ khoá: "night theme" khớp với `dark-mode.md`
- Nếu có khớp, đưa ra cho maintainer: "Cái này giống `.out-of-scope/dark-mode.md`. Trước đây chúng ta đã từ chối vì [lý do]. Bạn vẫn nghĩ vậy chứ?"

Maintainer có thể:

- **Xác nhận**: issue mới được thêm vào danh sách "Các lần yêu cầu trước" của file đã có (file cũ có thể đặt tên `## Prior requests`, coi như cùng mục), rồi đóng
- **Cân nhắc lại**: file out-of-scope bị xoá hoặc cập nhật, và issue đi tiếp qua triage bình thường
- **Không đồng ý**: các issue có liên quan nhưng khác nhau, tiếp tục triage bình thường

## Khi nào ghi vào `.out-of-scope/`

Chỉ khi một **enhancement** (không phải bug) bị *từ chối* thành `wontfix`. Điều này áp dụng cho PR enhancement y như với issue: một PR bị từ chối được ghi lại ở đây để cùng yêu cầu đó không quay lại dưới dạng code mới.

**Không** ghi vào đây khi thứ gì đó bị đóng là `wontfix` vì nó **đã được cài đặt rồi**. Đó là tính năng đã làm, không phải tính năng bị từ chối; ghi nó lại sẽ đầu độc các kiểm tra chống trùng bằng những lần từ chối giả. Thay vào đó, comment đóng issue chỉ ra tính năng đó đang nằm ở đâu.

Luồng xử lý:

1. Maintainer quyết định một yêu cầu tính năng nằm ngoài phạm vi
2. Kiểm tra xem đã có file `.out-of-scope/` khớp chưa
3. Nếu có: thêm issue mới vào danh sách "Các lần yêu cầu trước"
4. Nếu chưa: tạo file mới với tên khái niệm, quyết định, lý do, và yêu cầu đầu tiên
5. Đăng comment lên issue giải thích quyết định và nhắc tới file `.out-of-scope/`
6. Đóng issue với label `wontfix`

## Cập nhật hoặc xoá file out-of-scope

Nếu maintainer đổi ý về một khái niệm đã từ chối trước đây:

- Xoá file `.out-of-scope/`
- Skill không cần mở lại các issue cũ; chúng là bản ghi lịch sử
- Issue mới đã khơi ra việc cân nhắc lại sẽ đi tiếp qua triage bình thường
