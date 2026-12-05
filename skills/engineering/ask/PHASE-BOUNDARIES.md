# Ranh giới giai đoạn

Một **giai đoạn** (phase) là một khối việc trong một session: phần hỏi vặn, phần cài đặt, phần QA. Định nghĩa này cố ý mơ hồ: một giai đoạn kết thúc khi bạn nghĩ *"ok, xong phần đó rồi"*.

**Ranh giới giai đoạn** là khoảng trống giữa hai giai đoạn, và đó là nơi duy nhất quyết định này thuộc về. Giữa giai đoạn thì không có quyết định nào phải ra: tiếp tục, hoặc tách phần việc còn lại cho subagent. Compact giữa giai đoạn khiến agent mất mạch.

## Năm lựa chọn

| Lựa chọn     | Nó làm gì                                                        |
| ------------ | --------------------------------------------------------------- |
| **Continue (Tiếp tục)** | Ở lại trong session. Không chuyển context gì cả.         |
| **`/clear`** | Làm trống context window và bắt đầu từ con số không.             |
| **`/handoff`** | Viết một file markdown mang đi được và gieo nó vào một session ở bất cứ đâu. |
| **Subagent** | Gửi việc sang context window riêng của nó và nhận báo cáo về.    |
| **`/compact`** | Nén context này và gieo bản tóm tắt vào một session mới.       |

## Cây quyết định

Đi từ trên xuống tại ranh giới. Câu **có** đầu tiên thắng.

**1. Bạn có thể tiếp tục trong session này không?** Hai điều khiến câu trả lời là có: giai đoạn tiếp theo cần giai đoạn này làm **nguồn gốc** (primary source), hoặc bạn còn đủ smart zone (~150k token) để giai đoạn tiếp theo vừa. Hỏi vặn → cài đặt là trường hợp có điển hình: phần cài đặt muốn nguyên văn lập luận, không phải bản tóm tắt của nó. Tiếp tục không tốn gì và không mất gì, nên phải loại trừ nó trước mọi thứ khác.

**2. Context có không liên quan tới bước tiếp theo không?** Mọi thứ trong session này (phần khám phá, các quyết định, các ngõ cụt) có vứt đi được không? Nếu có, **`/clear`**. Đó là nước đi rẻ nhất trên bàn cờ: không tốn thời gian và trả lại toàn bộ window. `/clear` cũng không phải là chấm hết: session cũ vẫn có thể resume.

Cái giá của việc chọn sai ở đây là một chiều. Clear một context *có liên quan* là bạn mất **lý do** đằng sau thứ đã build, và đọc lại diff bao nhiêu cũng không lấy lại được.

**3. Bạn có cần handoff không?** `/handoff` có phạm vi hẹp. Bạn chỉ cần nó khi bạn đang:

- chuyển sang một **harness mới** (Claude → Codex),
- chuyển sang một **thư mục mới** hoặc repo mới,
- gửi công việc cho một **đồng nghiệp**,
- hoặc tách ra một việc phụ bạn phát hiện **giữa giai đoạn** mà không làm chệch việc đang làm.

Danh sách đó là toàn bộ điều kiện. Thứ `/handoff` mang lại là **tính di động**: một file đi được. Nếu không có gì phải đi, bạn không cần nó.

**4. Việc này có làm AFK được không?** Nó có được khoanh vùng đủ chặt để chạy trong lúc bạn rời bàn phím, không cần lái không? Nếu có, gửi nó cho một **subagent** và để session này nguyên vẹn. Review tự động là trường hợp điển hình: agent đọc diff và báo cáo, và bạn không cần có mặt trong lúc nó làm.

**5. Ngược lại, `/compact`.** Context có liên quan, cùng harness, cùng thư mục, và bạn cần ở lại trong vòng lặp: đây là nơi cây quyết định dừng lại, và nó dừng ở đây khá thường xuyên. Truyền cho nó một chỉ dẫn (`/compact we're going to QA this area`) để bản tóm tắt giữ lại thứ giai đoạn tiếp theo cần.

`/compact` là **mặc định, không phải thứ với tới đầu tiên**. Nó nằm ở đáy vì bốn câu hỏi phía trên đều rẻ hơn hoặc chính xác hơn. Kiểu thất bại khi người ta bắt đầu từ đây là một session mới tự tin mà sai về một quyết định đã bị bản tóm tắt làm phẳng.

## Nguồn gốc và nguồn thứ cấp

Mọi nước đi trừ **Continue** đều biến một **nguồn gốc** (primary source) thành một **nguồn thứ cấp** (secondary source): session như nó đã diễn ra bị thay bằng một bản tóm tắt. Sự đánh đổi luôn có cùng hình dạng:

| Nguồn                             | Thông tin   | Nhiễu | Không gian xoay xở |
| --------------------------------- | ----------- | ----- | ------------------ |
| Gốc (Continue)                    | Đầy đủ      | Nhiều | Ít                 |
| Thứ cấp (`/compact`, `/handoff`)  | Hao hụt     | Ít hơn | Nhiều             |

Đây là lý do câu hỏi 1 đứng đầu. Bạn chỉ trả giá hao hụt khi ở lại tốn kém hơn lợi ích nó mang lại.

## Đây là các phán đoán

Các câu hỏi này không khách quan: mỗi câu đều có gu cá nhân trong đó, và cùng một ranh giới có thể đi hai hướng vào hai ngày khác nhau. Giá trị nằm ở việc hỏi chúng **theo thứ tự**, tại ranh giới chứ không phải giữa lúc đang làm.
