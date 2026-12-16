# Định dạng ADR

ADR nằm trong `docs/adr/` và đánh số tuần tự: `0001-slug.md`, `0002-slug.md`, v.v.

Tạo thư mục `docs/adr/` theo kiểu lười: chỉ khi cần ADR đầu tiên.

## Template

```md
# {Tiêu đề ngắn của quyết định}

{1-3 câu: bối cảnh là gì, ta đã quyết định gì, và vì sao.}
```

Vậy thôi. Một ADR có thể chỉ là một đoạn văn. Giá trị nằm ở việc ghi lại *rằng* một quyết định đã được đưa ra và *vì sao*, không nằm ở việc điền đủ các mục.

## Các mục tuỳ chọn

Chỉ thêm khi chúng thật sự có giá trị. Đa số ADR không cần.

- **Considered Options** (Các phương án đã cân nhắc): chỉ khi các phương án bị loại đáng để nhớ
- **Consequences** (Hệ quả): chỉ khi cần chỉ ra các ảnh hưởng dây chuyền không hiển nhiên

## Khi một quyết định thay đổi

Code nói app làm _gì_, và luôn là nguồn sự thật cho điều đó. ADR bổ sung _vì sao_. Khi code đã đi khác một ADR, viết một ADR mới cho quyết định mới, đưa cách làm cũ vào mục Considered Options của nó ("từng làm thế này, rồi bỏ, vì..."), và xoá ADR cũ. Git vẫn giữ nó. Xoá luôn mọi ADR không đạt chuẩn bên dưới.

## Đánh số

Quét `docs/adr/` tìm số lớn nhất hiện có rồi cộng một.

## Khi nào đề xuất ADR

Cả ba điều sau phải đúng:

1. **Khó đảo ngược**: cái giá của việc đổi ý về sau là đáng kể
2. **Gây bất ngờ nếu thiếu ngữ cảnh**: người đọc sau này nhìn code sẽ thắc mắc "trời đất, sao họ lại làm kiểu này?"
3. **Là kết quả của một đánh đổi thật**: đã có phương án thay thế thật sự và bạn chọn một cái vì lý do cụ thể

Nếu quyết định dễ đảo ngược, bỏ qua: cứ đảo ngược là xong. Nếu nó không gây bất ngờ, chẳng ai thắc mắc vì sao. Nếu không có phương án thay thế thật, chẳng có gì để ghi ngoài "ta đã làm điều hiển nhiên."

### Những gì đủ điều kiện

- **Hình dạng kiến trúc.** "Ta dùng monorepo." "Write model dùng event sourcing, read model được project sang Postgres."
- **Mẫu tích hợp giữa các context.** "Ordering và Billing giao tiếp qua domain event, không qua HTTP đồng bộ."
- **Lựa chọn công nghệ kèm lock-in.** Database, message bus, nhà cung cấp auth, đích deploy. Không phải mọi thư viện: chỉ những cái mà thay ra mất cả quý.
- **Quyết định về ranh giới và phạm vi.** "Dữ liệu Customer thuộc sở hữu của context Customer; các context khác chỉ tham chiếu bằng ID." Những cái "không" rõ ràng cũng giá trị như những cái "có".
- **Cố ý đi lệch khỏi con đường hiển nhiên.** "Ta viết SQL tay thay vì dùng ORM vì X." Bất cứ thứ gì mà người đọc hợp lý sẽ đoán ngược lại. Những ADR này ngăn kỹ sư tiếp theo "sửa" một thứ vốn được làm có chủ đích.
- **Ràng buộc không thấy được trong code.** "Dữ liệu khách hàng (CCCD, số điện thoại) phải lưu trên server đặt tại Việt Nam vì yêu cầu lưu trữ dữ liệu trong nước." "Thời gian phản hồi phải dưới 200ms vì cam kết SLA với cổng thanh toán đối tác."
- **Phương án bị loại khi lý do loại không hiển nhiên.** Nếu bạn đã cân nhắc GraphQL và chọn REST vì lý do tinh tế, ghi lại; không thì sáu tháng nữa lại có người đề xuất GraphQL.
