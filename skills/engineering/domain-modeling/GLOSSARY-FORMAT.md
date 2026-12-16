# Định dạng GLOSSARY.md

## Cấu trúc

```md
# {Context Name}

{Một hoặc hai câu mô tả context này là gì và vì sao nó tồn tại.}

## Language

**Order**:
{Một hoặc hai câu mô tả thuật ngữ}
_Avoid_: Purchase, transaction

**Invoice**:
Hoá đơn điện tử VAT xuất cho một **Order**, gửi tới **Customer** của nó sau khi giao hàng, ghi mã số thuế người mua nếu có.
_Avoid_: Bill, payment request, phiếu thu

**Customer**:
Một cá nhân hoặc doanh nghiệp đặt một **Order**, định danh bằng số điện thoại.
_Avoid_: Client, buyer, account
```

## Quy tắc

- **Có chính kiến.** Khi có nhiều từ cho cùng một khái niệm, chọn từ tốt nhất và liệt kê các từ còn lại dưới `_Avoid_`.
- **Định nghĩa gọn.** Tối đa một hoặc hai câu. Định nghĩa nó LÀ gì, không phải nó làm gì.
- **In đậm thuật ngữ glossary khác nằm trong định nghĩa.** Khi định nghĩa nhắc tới một thuật ngữ khác, viết nó thành `**Order**`, và để câu xung quanh nói hai thuật ngữ liên quan với nhau thế nào.
- **Chỉ đưa vào thuật ngữ riêng của context dự án này.** Khái niệm lập trình chung (timeout, kiểu lỗi, pattern tiện ích) không thuộc về đây kể cả khi dự án dùng chúng nhiều. Trước khi thêm một thuật ngữ, tự hỏi: đây là khái niệm riêng của context này, hay khái niệm lập trình chung? Chỉ cái trước mới thuộc về đây.
- **Gom thuật ngữ dưới tiêu đề con** khi xuất hiện các cụm tự nhiên. Nếu mọi thuật ngữ thuộc về một mảng gắn kết duy nhất, danh sách phẳng là được.

## Repo một context vs nhiều context

**Một context (đa số repo):** Một `GLOSSARY.md` ở gốc repo.

**Nhiều context:** Một `GLOSSARY-MAP.md` ở gốc repo liệt kê các context, chúng nằm ở đâu, và liên quan với nhau thế nào:

```md
# Glossary Map

## Contexts

- [Ordering](./src/ordering/GLOSSARY.md): nhận và theo dõi đơn hàng của khách
- [Billing](./src/billing/GLOSSARY.md): xuất hoá đơn điện tử VAT và xử lý thanh toán qua VNPay/MoMo
- [Fulfillment](./src/fulfillment/GLOSSARY.md): quản lý lấy hàng trong kho và giao qua GHN/GHTK

## Relationships

- **Ordering → Fulfillment**: Ordering phát event `OrderPlaced`; Fulfillment tiêu thụ chúng để bắt đầu lấy hàng
- **Fulfillment → Billing**: Fulfillment phát event `ShipmentDispatched`; Billing tiêu thụ chúng để tạo hoá đơn
- **Ordering ↔ Billing**: Dùng chung kiểu `CustomerId` và `Money`
```

Skill tự suy ra cấu trúc nào đang áp dụng:

- Nếu có `GLOSSARY-MAP.md`, đọc nó để tìm các context
- Nếu chỉ có `GLOSSARY.md` ở gốc, là một context
- Nếu không có cái nào, tạo `GLOSSARY.md` ở gốc theo kiểu lười khi thuật ngữ đầu tiên được chốt

Khi có nhiều context, suy ra chủ đề hiện tại liên quan tới context nào. Nếu không rõ, hỏi.
