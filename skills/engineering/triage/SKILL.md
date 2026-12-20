---
name: triage
description: Đưa issue và PR từ bên ngoài qua một máy trạng thái gồm các vai trò triage, phân loại, xác minh, hỏi vặn nếu cần, và viết brief sẵn sàng cho agent.
disable-model-invocation: true
---

# Triage

Đưa các issue trên issue tracker của dự án qua một máy trạng thái nhỏ gồm các vai trò triage.

Nếu repo này coi pull request từ bên ngoài là một kênh gửi yêu cầu (xem cấu hình issue-tracker), triage cũng bao gồm chúng: **một PR là một issue có đính kèm code**, dùng cùng vai trò, cùng trạng thái, cùng máy, với vài điểm khác biệt được đánh dấu "với PR" bên dưới. Phân giải một `#42` trơn thành issue hay PR theo cấu hình tracker.

Mọi comment hay issue đăng lên issue tracker trong lúc triage **bắt buộc** phải bắt đầu bằng dòng tuyên bố này:

```
> *Nội dung này do AI tạo ra trong lúc triage.*
```

## Tài liệu tham chiếu

- [AGENT-BRIEF.md](AGENT-BRIEF.md): cách viết agent brief bền vững
- [OUT-OF-SCOPE.md](OUT-OF-SCOPE.md): cách kho kiến thức `.out-of-scope/` vận hành

## Vai trò

Hai vai trò **phân loại**:

- `bug`: có gì đó hỏng
- `enhancement`: tính năng mới hoặc cải tiến

Năm vai trò **trạng thái**:

- `needs-triage`: maintainer cần đánh giá
- `needs-info`: đang chờ người báo cáo cung cấp thêm thông tin
- `ready-for-agent`: đã đặc tả đầy đủ, sẵn sàng cho một agent AFK
- `ready-for-human`: cần con người cài đặt
- `wontfix`: sẽ không xử lý

Với PR, các trạng thái giống vậy được hiểu theo code đính kèm: `ready-for-agent` nghĩa là đã có brief đính kèm và một agent nên làm bước tiếp theo trên diff; `ready-for-human` nghĩa là nó đã sẵn sàng để con người merge.

Mỗi issue đã triage phải mang đúng một vai trò phân loại và một vai trò trạng thái. Nếu các vai trò trạng thái mâu thuẫn, báo ra và hỏi maintainer trước khi làm bất cứ gì khác.

Đây là tên vai trò chuẩn. Chuỗi label thực tế dùng trong issue tracker có thể khác. Bảng ánh xạ lẽ ra đã được cung cấp cho bạn. Nếu chưa, bảo người dùng chạy `/setup-skills`.

Chuyển trạng thái: một issue chưa có label thường đi vào `needs-triage` trước; từ đó nó chuyển sang `needs-info`, `ready-for-agent`, `ready-for-human`, hoặc `wontfix`. `needs-info` quay về `needs-triage` khi người báo cáo trả lời. Maintainer có thể ghi đè bất cứ lúc nào; báo ra những lần chuyển trông bất thường và hỏi trước khi tiếp tục.

## Cách gọi

Maintainer gọi `/triage` và mô tả điều họ muốn bằng ngôn ngữ tự nhiên. Diễn giải yêu cầu và hành động. Ví dụ:

- "Cho tôi xem mọi thứ cần tôi để ý"
- "Xem #42 đi" (issue hoặc PR)
- "Chuyển #42 sang ready-for-agent"
- "Có gì sẵn sàng cho agent nhận làm?"

## Hiển thị những gì cần để ý

Truy vấn issue tracker và trình bày ba nhóm, cũ nhất trước:

1. **Chưa có label**: chưa bao giờ được triage.
2. **`needs-triage`**: đang đánh giá.
3. **`needs-info` có hoạt động của người báo cáo kể từ ghi chú triage gần nhất**: cần đánh giá lại.

Khi PR nằm trong phạm vi, đưa các PR từ bên ngoài vào các nhóm này và gắn thẻ mỗi dòng `[PR]` hoặc `[issue]`. Bước khám phá chỉ đưa ra các PR *từ bên ngoài* (cấu hình tracker định nghĩa ai được tính là bên ngoài), nên PR đang làm dở của một cộng tác viên không phải là việc triage. Bộ lọc này chỉ áp dụng cho bước khám phá; một PR được nêu tên rõ ràng thì luôn được triage bất kể tác giả.

Hiển thị số lượng và tóm tắt một dòng cho mỗi mục. Để maintainer chọn.

## Triage một issue hoặc PR cụ thể

1. **Thu thập context.** Đọc toàn bộ issue hoặc PR (body, comment, label, tác giả, ngày tháng; với PR thì đọc cả diff). Phân tích mọi ghi chú triage trước đó để không hỏi lại những câu đã được giải quyết. Khám phá codebase bằng glossary domain của dự án, tôn trọng các ADR trong khu vực đó. Chạy hai kiểm tra trên codebase: (a) **trùng lặp**: tìm xem đã có phần cài đặt nào cho hành vi được yêu cầu chưa, theo khái niệm domain (không chỉ theo câu chữ của yêu cầu), và báo lại bạn đã tìm ở đâu. Nếu tìm thấy, đó là `wontfix` do đã cài đặt rồi (bước 5). (b) **đã từ chối trước đây**: đọc `.out-of-scope/*.md` và đưa ra bất kỳ file nào giống yêu cầu này.

2. **Đề xuất.** Nói cho maintainer đề xuất phân loại và trạng thái của bạn kèm lập luận, cộng với một tóm tắt ngắn về codebase liên quan tới yêu cầu (bao gồm việc nó đã được cài đặt chưa). Chờ chỉ đạo.

3. **Xác minh khẳng định.** Trước khi hỏi vặn, kiểm tra xem khẳng định có đứng vững không. Với bug, tái hiện nó theo các bước của người báo cáo. Với PR, xác nhận diff làm đúng như nó tuyên bố: checkout nó, chạy các test hoặc lệnh liên quan. Báo lại chuyện gì đã xảy ra: đã xác nhận (kèm đường đi trong code), thất bại, hoặc không đủ chi tiết (một tín hiệu mạnh cho `needs-info`). Một lần xác minh thành công giúp agent brief mạnh hơn nhiều.

4. **Hỏi vặn (nếu cần).** Nếu yêu cầu cần được làm rõ thêm, gọi Skill tool hai lần, cho "grilling" và "domain-modeling", rồi hỏi vặn cho tới khi nó thành hình, mỗi lần một vòng câu hỏi, mài sắc các thuật ngữ domain và cập nhật `GLOSSARY.md`/ADR ngay khi các quyết định được chốt.

5. **Áp dụng kết quả:**
   - `ready-for-agent`: đăng một comment agent brief ([AGENT-BRIEF.md](AGENT-BRIEF.md)).
   - `ready-for-human`: cùng cấu trúc với agent brief, nhưng ghi rõ vì sao không giao cho agent được (cần phán đoán, cần truy cập bên ngoài, quyết định thiết kế, test thủ công).
   - `needs-info`: đăng ghi chú triage (mẫu bên dưới).
   - Với `wontfix`, đóng issue, comment tuỳ theo *lý do*:
     - **Đã cài đặt rồi**: thay đổi đó đã có trong codebase. Chỉ ra nó nằm ở đâu; **không** ghi vào `.out-of-scope/` (kho đó dành cho yêu cầu *bị từ chối*, không phải yêu cầu đã làm).
     - **Từ chối (bug)**: giải thích lịch sự, rồi đóng.
     - **Từ chối (enhancement)**: ghi vào `.out-of-scope/`, dẫn link tới nó từ một comment, rồi đóng ([OUT-OF-SCOPE.md](OUT-OF-SCOPE.md)).
   - `needs-triage`: gắn vai trò. Comment tuỳ chọn nếu đã có tiến triển một phần.

## Ghi đè trạng thái nhanh

Nếu maintainer nói "chuyển #42 sang ready-for-agent", tin họ và gắn vai trò trực tiếp. Xác nhận việc bạn sắp làm (đổi vai trò, comment, đóng), rồi hành động. Bỏ qua phần hỏi vặn. Nếu chuyển sang `ready-for-agent` mà không có phiên hỏi vặn, hỏi họ có muốn viết agent brief không.

## Mẫu needs-info

```markdown
## Triage Notes

**Những gì đã rõ:**

- ý 1
- ý 2

**Cần bạn bổ sung (@reporter):**

- câu hỏi 1
- câu hỏi 2
```

Ghi mọi thứ đã giải quyết trong lúc hỏi vặn vào mục "Những gì đã rõ" để công sức không bị mất. Câu hỏi phải cụ thể và hành động được, không phải "vui lòng cung cấp thêm thông tin".

## Tiếp tục một phiên trước

Nếu issue hoặc PR đã có ghi chú triage trước đó, đọc chúng, kiểm tra xem người báo cáo đã trả lời câu hỏi nào còn treo chưa, và trình bày bức tranh cập nhật trước khi tiếp tục. Đừng hỏi lại những câu đã được giải quyết.
