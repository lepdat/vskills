---
name: domain-modeling
description: Xây dựng và mài sắc domain model của dự án. Dùng khi bàn về thuật ngữ trong codebase, viết hoặc sửa GLOSSARY.md, hoặc ghi lại hay sửa một ADR; cả khi người dùng nói "đặt tên khái niệm", "thống nhất thuật ngữ", "ghi quyết định kiến trúc".
---

# Domain Modeling

Chủ động xây dựng và mài sắc domain model của dự án trong lúc thiết kế. Đây là kỷ luật *chủ động*: chất vấn thuật ngữ, nghĩ ra kịch bản biên, và ghi glossary (bảng thuật ngữ) cùng các quyết định xuống ngay khoảnh khắc chúng kết tinh. (Chỉ *đọc* `GLOSSARY.md` để lấy từ vựng thì không phải skill này: đó là thói quen một dòng mà skill nào cũng làm được. Skill này dành cho lúc bạn đang thay đổi model, không chỉ tiêu thụ nó.)

## Cấu trúc file

Đa số repo chỉ có một [bounded context](https://martinfowler.com/bliki/BoundedContext.html), theo nghĩa của DDD:

```
/
├── GLOSSARY.md
├── docs/
│   └── adr/
│       ├── 0001-event-sourced-orders.md
│       └── 0002-postgres-for-write-model.md
└── src/
```

Nếu có `GLOSSARY-MAP.md` ở gốc, repo có nhiều context. Map chỉ ra mỗi context nằm ở đâu:

```
/
├── GLOSSARY-MAP.md
├── docs/
│   └── adr/                          ← quyết định toàn hệ thống
├── src/
│   ├── ordering/
│   │   ├── GLOSSARY.md
│   │   └── docs/adr/                 ← quyết định riêng của context
│   └── billing/
│       ├── GLOSSARY.md
│       └── docs/adr/
```

Tạo file theo kiểu lười: chỉ khi bạn có gì đó để viết. Nếu chưa có `GLOSSARY.md`, tạo nó khi thuật ngữ đầu tiên được chốt. Nếu chưa có `docs/adr/`, tạo nó khi cần ADR đầu tiên.

## Trong phiên làm việc

### Đối chiếu với glossary

Khi người dùng dùng một thuật ngữ mâu thuẫn với ngôn ngữ đã có trong `GLOSSARY.md`, chỉ ra ngay. "Glossary của bạn định nghĩa 'cancellation' là X, nhưng có vẻ bạn đang muốn nói Y. Rốt cuộc là cái nào?"

### Mài sắc ngôn ngữ mù mờ

Khi người dùng dùng thuật ngữ mơ hồ hoặc bị quá tải nghĩa, đề xuất một thuật ngữ chuẩn chính xác. "Bạn đang nói 'account': ý bạn là Customer hay User? Hai cái đó khác nhau."

### Định danh rõ danh từ chung

Khi một danh từ chung (action, event, status, type) sẽ mang hai nghĩa trong cùng một context, **định danh rõ** nó bằng khái niệm sở hữu nó: **Message Action**, không phải **Action**. Giữa các context khác nhau thì để trần: bản thân context đã **định danh rõ** nó rồi.

### Bàn kịch bản cụ thể

Khi đang bàn về quan hệ trong domain, thử lửa chúng bằng các kịch bản cụ thể. Nghĩ ra kịch bản dò vào các trường hợp biên và buộc người dùng phải chính xác về ranh giới giữa các khái niệm.

### Đối chiếu chéo với code

Khi người dùng nói một thứ hoạt động thế nào, kiểm tra xem code có khớp không. Nếu thấy mâu thuẫn, nêu nó ra: "Code của bạn huỷ nguyên cả Order, nhưng bạn vừa nói có thể huỷ một phần. Cái nào đúng?"

### Cập nhật GLOSSARY.md ngay tại chỗ

Khi một thuật ngữ được chốt, cập nhật `GLOSSARY.md` ngay lúc đó. Không gom lại làm một lượt: ghi lại ngay khi chúng xảy ra. Dùng định dạng trong [GLOSSARY-FORMAT.md](./GLOSSARY-FORMAT.md).

`GLOSSARY.md` phải hoàn toàn không có chi tiết cài đặt. Không coi `GLOSSARY.md` là spec, chỗ nháp, hay kho chứa quyết định cài đặt. Nó là glossary và không gì khác.

### Đề xuất ADR một cách dè dặt

Chỉ đề xuất tạo ADR khi cả ba điều sau đều đúng:

1. **Khó đảo ngược**: cái giá của việc đổi ý về sau là đáng kể
2. **Gây bất ngờ nếu thiếu ngữ cảnh**: người đọc sau này sẽ thắc mắc "sao họ lại làm kiểu này?"
3. **Là kết quả của một đánh đổi thật**: đã có phương án thay thế thật sự và bạn chọn một cái vì lý do cụ thể

Thiếu bất kỳ điều nào trong ba, bỏ qua ADR. Dùng định dạng trong [ADR-FORMAT.md](./ADR-FORMAT.md).
