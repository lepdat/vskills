# vskills

Bộ skill cho agent (slash command và hành vi) mà Claude Code nạp vào. Các skill được chia vào từng nhóm (bucket) và được dùng thông qua cấu hình riêng cho từng repo do `/setup-skills` sinh ra.

## Language (Ngôn ngữ)

**Issue tracker**:
Công cụ lưu issue của một repo: GitHub Issues, Linear, quy ước markdown cục bộ trong `.scratch/`, hoặc thứ tương tự. Các skill như `to-tickets`, `to-spec` và `triage` đọc từ đó và ghi vào đó.
_Avoid_: backlog manager, backlog backend, issue host

**Issue**:
Một đơn vị công việc được theo dõi trong **Issue tracker**: một bug, task, spec, hoặc một slice do `to-tickets` tạo ra.
_Avoid_: ticket (chỉ dùng khi trích dẫn hệ thống bên ngoài gọi chúng là ticket, hoặc cho **Decision ticket**, xem bên dưới)

**Decision ticket**:
Một đơn vị của `wayfinder`: một **Issue** con của `wayfinder:map`, chứa một *câu hỏi* mà lời giải là một quyết định, chứ không phải một slice của bản build cần thực thi. Chữ **decision** là thứ giữ nó tách biệt với ticket triển khai; `wayfinder` giới thiệu thuật ngữ này, sau đó dùng "ticket".

**Triage role**:
Một label chuẩn của state machine, gắn vào **Issue** trong lúc triage (ví dụ `needs-triage`, `ready-for-afk`). Mỗi role ánh xạ tới một chuỗi label thật trong **Issue tracker** thông qua `docs/agents/triage-labels.md`.

## Relationships (Quan hệ)

- Một **Issue tracker** chứa nhiều **Issue**
- Một **Issue** mang đúng một **Triage role** tại mỗi thời điểm
- Một **Decision ticket** là một **Issue** (con của một `wayfinder:map`)

## Flagged ambiguities (Chỗ mơ hồ đã đánh dấu)

- "backlog" trước đây được dùng cho cả *công cụ* chứa issue lẫn *khối công việc* bên trong nó. Đã chốt: công cụ là **Issue tracker**; "backlog" không còn được dùng làm thuật ngữ domain.
- "backlog backend" / "backlog manager". Đã chốt: gộp vào **Issue tracker**.
