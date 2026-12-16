# Design It Twice (Thiết kế hai lần)

Khi người dùng muốn khám phá các interface thay thế cho một ứng viên làm sâu đã chọn, dùng mẫu subagent song song này. Dựa trên "Design It Twice" (Ousterhout): ý tưởng đầu tiên của bạn khó mà là ý tưởng tốt nhất.

Dùng bộ từ vựng trong [SKILL.md](SKILL.md): **module**, **interface**, **seam**, **adapter**, **leverage (đòn bẩy)**.

## Quy trình

### 1. Khoanh vùng không gian vấn đề

Trước khi tạo subagent, viết một bản giải thích hướng tới người dùng về không gian vấn đề của ứng viên đã chọn:

- Các ràng buộc mà bất kỳ interface mới nào cũng phải thoả mãn
- Các dependency nó sẽ dựa vào, và chúng thuộc loại nào (xem [DEEPENING.md](DEEPENING.md))
- Một bản phác code minh hoạ sơ bộ để neo các ràng buộc lại, không phải đề xuất, chỉ là cách làm cho ràng buộc cụ thể hơn

Cho người dùng xem phần này, rồi chuyển ngay sang Bước 2. Người dùng đọc và suy nghĩ trong lúc các subagent làm việc song song.

### 2. Tạo subagent

Tạo từ 3 subagent trở lên chạy song song, mỗi cái với một context window mới. Mỗi subagent phải đưa ra một interface **khác biệt triệt để** cho module được làm sâu.

Prompt cho mỗi subagent một bản brief kỹ thuật riêng (đường dẫn file, chi tiết về coupling, loại dependency theo [DEEPENING.md](DEEPENING.md), những gì nằm sau seam). Bản brief này độc lập với phần giải thích không gian vấn đề cho người dùng ở Bước 1. Giao cho mỗi agent một ràng buộc thiết kế khác nhau:

- Agent 1: "Tối thiểu hoá interface: nhắm tối đa 1–3 điểm vào. Tối đa hoá đòn bẩy trên mỗi điểm vào."
- Agent 2: "Tối đa hoá tính linh hoạt: hỗ trợ nhiều use case và khả năng mở rộng."
- Agent 3: "Tối ưu cho bên gọi phổ biến nhất: làm cho trường hợp mặc định trở nên tầm thường."
- Agent 4 (nếu phù hợp): "Thiết kế xoay quanh ports & adapters cho các dependency đi qua seam."

Đưa cả bộ từ vựng trong [SKILL.md](SKILL.md) lẫn bộ từ vựng trong GLOSSARY.md vào brief để mỗi subagent đặt tên nhất quán với ngôn ngữ kiến trúc và ngôn ngữ domain của dự án.

Mỗi subagent trả về:

1. Interface (kiểu, method, tham số, cộng với bất biến, thứ tự, các kiểu lỗi)
2. Ví dụ sử dụng cho thấy bên gọi dùng nó thế nào
3. Phần cài đặt giấu những gì sau seam
4. Chiến lược dependency và các adapter (xem [DEEPENING.md](DEEPENING.md))
5. Đánh đổi: chỗ nào đòn bẩy cao, chỗ nào mỏng

### 3. Trình bày và so sánh

Trình bày lần lượt từng thiết kế để người dùng tiêu hoá từng cái, rồi so sánh chúng bằng văn xuôi. Đối chiếu theo **độ sâu (depth)** (đòn bẩy tại interface), **tính cục bộ (locality)** (thay đổi tập trung ở đâu), và **vị trí đặt seam**.

Sau khi so sánh, đưa ra khuyến nghị của chính bạn: thiết kế nào bạn thấy mạnh nhất và vì sao. Nếu các phần từ những thiết kế khác nhau ghép lại tốt, đề xuất một bản lai. Hãy có chính kiến: người dùng muốn một nhận định rõ ràng, không phải một thực đơn.
