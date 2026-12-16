# Domain Docs

Cách các skill engineering nên đọc tài liệu domain của repo này khi khám phá codebase.

## Trước khi khám phá, đọc những file này

- **`GLOSSARY.md`** ở gốc repo, hoặc
- **`GLOSSARY-MAP.md`** ở gốc repo nếu có: nó trỏ tới một `GLOSSARY.md` cho mỗi context. Đọc từng file liên quan tới chủ đề.
- **`docs/adr/`**: đọc các ADR đụng tới vùng bạn sắp làm. Ở repo multi-context, xem thêm `src/<context>/docs/adr/` để tìm các quyết định riêng của context đó.

Nếu bất kỳ file nào trong số này không tồn tại, **cứ lặng lẽ làm tiếp**. Đừng nêu chuyện chúng vắng mặt; đừng đề xuất tạo chúng ngay từ đầu. Skill `/domain-modeling` (được gọi qua `/grilling` và `/improve-codebase-architecture`) sẽ tạo chúng dần khi thuật ngữ hoặc quyết định thực sự được chốt.

## Cấu trúc file

Repo single-context (phần lớn repo):

```
/
├── GLOSSARY.md
├── docs/adr/
│   ├── 0001-event-sourced-orders.md
│   └── 0002-postgres-for-write-model.md
└── src/
```

Repo multi-context (có `GLOSSARY-MAP.md` ở gốc):

```
/
├── GLOSSARY-MAP.md
├── docs/adr/                          ← system-wide decisions
└── src/
    ├── ordering/
    │   ├── GLOSSARY.md
    │   └── docs/adr/                  ← context-specific decisions
    └── billing/
        ├── GLOSSARY.md
        └── docs/adr/
```

## Dùng đúng từ vựng của glossary

Khi output của bạn gọi tên một khái niệm domain (trong tiêu đề issue, đề xuất refactor, giả thuyết, tên test), dùng thuật ngữ đúng như định nghĩa trong `GLOSSARY.md`. Đừng trôi sang các từ đồng nghĩa mà glossary đã ghi rõ là tránh dùng.

Nếu khái niệm bạn cần chưa có trong glossary, đó là một tín hiệu: hoặc bạn đang bịa ra ngôn ngữ mà dự án không dùng (cân nhắc lại), hoặc có một lỗ hổng thật (ghi lại cho `/domain-modeling`).

## Nêu rõ xung đột với ADR

Nếu output của bạn mâu thuẫn với một ADR đang có, nêu ra rõ ràng thay vì lặng lẽ làm ngược:

> _Mâu thuẫn với ADR-0007 (event-sourced orders), nhưng đáng mở lại vì…_
