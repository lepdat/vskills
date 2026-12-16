---
name: research
description: Điều tra một câu hỏi dựa trên nguồn gốc đáng tin cậy và ghi kết quả thành một file Markdown trong repo. Dùng khi người dùng muốn nghiên cứu một chủ đề, thu thập thông tin tài liệu hay API, hoặc giao việc đọc tài liệu cho một agent chạy nền.
---

Khởi chạy một **agent chạy nền** để làm phần nghiên cứu, để bạn tiếp tục làm việc trong lúc nó đọc. Khởi chạy nó với một context window mới.

Việc của nó:

1. Điều tra câu hỏi dựa trên **nguồn gốc** (tài liệu chính thức, source code, đặc tả, API của chính bên cung cấp), không phải bài viết lại thứ cấp về chúng. Lần theo mọi khẳng định về tới nguồn sở hữu nó.
2. Ghi kết quả vào một file Markdown duy nhất, trích nguồn cho từng khẳng định.
3. Lưu nó ở nơi repo vốn đã giữ các ghi chú kiểu này; theo đúng quy ước hiện có, và nếu chưa có quy ước thì đặt ở chỗ hợp lý và nói rõ đặt ở đâu.
