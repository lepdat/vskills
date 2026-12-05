---
name: wizard
description: Tạo một bash wizard tương tác dẫn con người qua những bước chỉ họ mới làm được. Dùng khi cấp phát hạ tầng, thiết lập credential hay CI secret, đi qua một dashboard bên thứ ba lạ lẫm, hoặc chạy một migration hay cutover một lần. Đừng gọi skill này cho những bước agent tự làm được.
---

# Wizard

Một **wizard** là một bash script dẫn con người, từng bước một, qua một quy trình thủ công vừa mệt khi tự làm bằng tay vừa mệt khi phải giải thích lại cho AI mỗi lần. Nó mở từng URL, nói chính xác cần bấm gì và copy gì, lấy các giá trị, ghi chúng vào đúng chỗ (`.env`, GitHub secrets), xác nhận ở mỗi giai đoạn, và cho biết còn bao nhiêu giai đoạn. Nó có thể cấu hình dịch vụ bên thứ ba, chạy một migration một lần, hoặc chuyển dự án từ trạng thái này sang trạng thái khác.

Phần UX dễ chịu đã được [template.sh](template.sh) giải quyết sẵn: tiến độ theo từng giai đoạn, cổng xác nhận, mở URL đa nền tảng (kể cả WSL), nhập secret ẩn, upsert `.env` idempotent, ghi `gh secret`/`gh variable`, và bản tóm tắt khi kết thúc. **Việc của bạn chỉ là khoanh vùng quy trình và viết các stage của nó.** Thư viện phía trên mốc `STAGES` giống hệt nhau ở mọi wizard; sự nhất quán đó chính là mục đích: không bao giờ sửa tay nó.

Mặc định wizard là đồ dùng một lần: build cho một lần chạy, lưu vào đường dẫn nháp hoặc `scripts/`, xoá khi xong việc. Chỉ commit nó khi người dùng muốn một quy trình thiết lập lặp lại được và nên nằm trong repo.

## Quy trình

### 1. Khoanh vùng quy trình

Xác định mọi bước thủ công con người phải làm và mọi giá trị được lấy trong quá trình đó. Đọc repo trước, đừng hỏi khi chưa biết gì:

- Với thiết lập: `.env`, `.env.example`, `.env.*`, `README`, `docker-compose*`, config của framework, và `.github/workflows/*` (mỗi tham chiếu `secrets.*` / `vars.*` là một giá trị wizard phải tạo ra).
- Với migration hay chuyển đổi: trạng thái hiện tại, trạng thái đích, và các hành động không đảo ngược được ở giữa.

Rồi cho người dùng xem danh sách giai đoạn theo thứ tự và các giá trị mỗi giai đoạn tạo ra, và xác nhận: họ có thể thêm, bỏ, hoặc sắp lại.

**Xong khi:** mọi giai đoạn đã được đặt tên theo thứ tự, và với mỗi giá trị được lấy bạn biết (a) con người lấy nó ở đâu, (b) nó được ghi vào đâu (`.env`, một GitHub secret, cả hai, hoặc không đâu cả; có giai đoạn chỉ là hành động), và (c) nó là bí mật (nhập ẩn) hay công khai.

### 2. Vạch hành trình của từng giai đoạn

Với mỗi giai đoạn, viết đường đi chính xác con người sẽ đi theo: mở URL nào, làm gì ở đó, giá trị hiện ở đâu, nó điền vào biến nào: vd. "Dashboard → Developers → API keys → Reveal test key → copy". Chỗ nào bạn thực sự không biết giao diện hiện tại hay lệnh chính xác, nói rõ ra và hỏi người dùng hoặc kiểm tra tài liệu: không bao giờ bịa ra các bước có thể không tồn tại.

**Xong khi:** mọi giai đoạn đều dẫn về các chỉ dẫn cụ thể mà một người lạ cũng làm theo được.

### 3. Viết wizard

Copy `template.sh` tới đường dẫn đích. Thay stage ví dụ bằng mỗi bước một `stage`, theo thứ tự phụ thuộc. Dùng các helper của thư viện: `stage`, `say`/`step`, `open_url`, `ask`/`ask_secret`, `write_env`, `set_secret`/`set_var`, `pause`/`confirm`. Đặt `TOTAL_STAGES` bằng số stage bạn đã viết.

Giữ đúng chuẩn mà template đặt ra: mở URL trước khi hỏi giá trị của nó, dùng `ask_secret` cho mọi thứ bí mật, `write_env` mọi giá trị cần lưu lại, `set_secret` chỉ những giá trị CI thực sự cần, và `confirm` trước mọi hành động không đảo ngược được. Mỗi `stage` xoá màn hình để chỉ bước hiện tại hiện ra: giữ mỗi stage là một việc tập trung để không có gì con người cần bị trôi mất. Đừng động vào thư viện phía trên mốc.

### 4. Kiểm tra và bàn giao

- `bash -n <script>`; chạy `shellcheck` nếu có.
- `chmod +x <script>`.
- Đừng tự chạy nó từ đầu tới cuối: nó mở trình duyệt và chặn chờ con người nhập. Thay vào đó lần theo nó một cách tĩnh: mọi giá trị từ bước 1 đều được lấy và rơi vào đúng chỗ bước 1 đã nói, và mọi tên trong `set_secret` khớp chính xác với một tham chiếu `secrets.*` trong CI.
- Nói cho người dùng cách chạy nó. Nếu đó là một quy trình thiết lập lặp lại được, commit nó và dẫn link từ README để người tiếp theo chạy script thay vì hỏi AI.
