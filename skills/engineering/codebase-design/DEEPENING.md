# Làm sâu (Deepening)

Cách làm sâu một cụm shallow module một cách an toàn, dựa trên các dependency của nó. Giả định bạn đã nắm bộ từ vựng trong [SKILL.md](SKILL.md): **module**, **interface**, **seam**, **adapter**.

## Các loại dependency

Khi đánh giá một ứng viên để làm sâu, hãy phân loại các dependency của nó. Loại dependency quyết định cách test module đã làm sâu qua seam của nó.

### 1. In-process (trong tiến trình)

Tính toán thuần, state in-memory, không I/O. Luôn làm sâu được: gộp các module lại và test trực tiếp qua interface mới. Không cần adapter.

### 2. Local-substitutable (thay thế được tại chỗ)

Các dependency có bản thay thế chạy local cho test (PGLite thay cho Postgres, filesystem in-memory). Làm sâu được nếu bản thay thế đó tồn tại. Module đã làm sâu được test với bản thay thế chạy ngay trong bộ test. Seam là seam nội bộ; không có port nào ở interface bên ngoài của module.

### 3. Remote nhưng thuộc quyền mình (Ports & Adapters)

Các service của chính bạn nằm bên kia ranh giới mạng (microservice, API nội bộ). Định nghĩa một **port** (interface) tại seam. Deep module sở hữu logic; phần truyền tải (transport) được inject vào dưới dạng một **adapter**. Test dùng adapter in-memory. Production dùng adapter HTTP/gRPC/queue.

Dạng khuyến nghị: *"Định nghĩa một port tại seam, cài một adapter HTTP cho production và một adapter in-memory cho test, để logic nằm trong một deep module dù nó được triển khai qua mạng."*

### 4. Thực sự bên ngoài (Mock)

Các service bên thứ ba (VNPay, MoMo, nhà cung cấp SMS OTP, v.v.) mà bạn không kiểm soát. Module đã làm sâu nhận dependency bên ngoài dưới dạng một port được inject; test cung cấp một adapter mock.

## Kỷ luật seam

- **Một adapter nghĩa là seam giả định. Hai adapter nghĩa là seam thật.** Đừng tạo port trừ khi có ít nhất hai adapter đứng được (thường là production + test). Một seam chỉ có một adapter thì chỉ là lớp gián tiếp thừa.
- **Seam nội bộ vs seam bên ngoài.** Một deep module có thể có seam nội bộ (riêng của phần cài đặt, dùng cho test của chính nó) cũng như seam bên ngoài tại interface của nó. Đừng phơi seam nội bộ ra qua interface chỉ vì test có dùng chúng.

## Chiến lược test: thay thế, đừng chồng lớp

- Các unit test cũ trên shallow module trở thành đồ thừa khi đã có test tại interface của module đã làm sâu; xoá chúng đi.
- Viết test mới tại interface của module đã làm sâu. **Interface là bề mặt test**.
- Test kiểm tra kết quả quan sát được qua interface, không kiểm tra state nội bộ.
- Test phải sống sót qua các lần refactor nội bộ, vì chúng mô tả hành vi, không mô tả phần cài đặt. Nếu một test phải sửa khi phần cài đặt thay đổi, nó đang test vượt qua interface.
