# Issue tracker: Local Markdown

Issue và spec của repo này nằm dưới dạng file markdown trong `.scratch/`.

## Quy ước

- Mỗi feature một thư mục: `.scratch/<feature-slug>/`
- Spec là `.scratch/<feature-slug>/spec.md`
- Các issue triển khai là mỗi ticket một file tại `.scratch/<feature-slug>/issues/<NN>-<slug>.md`, đánh số từ `01`, không bao giờ gộp chung thành một file ticket duy nhất
- Trạng thái triage được ghi bằng một dòng `Status:` gần đầu mỗi file issue (xem `triage-labels.md` để biết chuỗi của từng vai trò)
- Comment và lịch sử trao đổi được nối vào cuối file, dưới heading `## Comments`

## When a skill says "publish to the issue tracker" (Khi skill bảo "đăng lên issue tracker")

Tạo một file mới trong `.scratch/<feature-slug>/` (tạo thư mục nếu cần).

## When a skill says "fetch the relevant ticket" (Khi skill bảo "lấy ticket liên quan")

Đọc file ở đường dẫn được tham chiếu. Người dùng thường sẽ đưa thẳng đường dẫn hoặc số issue.

## Wayfinding operations (Các thao tác wayfinding)

Dùng bởi `/wayfinder`. **Map** là một file, với mỗi ticket là một file **con**.

- **Map**: `.scratch/<effort>/map.md` (body gồm Notes / Decisions-so-far / Fog).
- **Child ticket**: `.scratch/<effort>/issues/NN-<slug>.md`, đánh số từ `01`, câu hỏi nằm trong body. Một dòng `Type:` ghi loại ticket (`research`/`prototype`/`grilling`/`task`); một dòng `Status:` ghi `claimed`/`resolved`.
- **Blocking**: một dòng `Blocked by: NN, NN` gần đầu file. Một ticket được gỡ chặn khi mọi file nó liệt kê đều `resolved`.
- **Frontier**: quét `.scratch/<effort>/issues/` tìm các file đang mở, không bị chặn và chưa ai nhận; file có số nhỏ nhất được chọn.
- **Claim**: đặt `Status: claimed` và lưu lại trước khi làm bất cứ việc gì.
- **Resolve**: nối câu trả lời vào dưới heading `## Answer`, đặt `Status: resolved`, rồi thêm một context pointer (tóm ý + link) dưới heading `## Decisions so far` trong `map.md`.
