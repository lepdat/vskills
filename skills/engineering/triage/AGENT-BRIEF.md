# Viết agent brief

Agent brief là một comment có cấu trúc đăng lên GitHub issue hoặc PR khi nó chuyển sang `ready-for-agent`. Nó là bản đặc tả có thẩm quyền mà một agent AFK sẽ làm theo. Body gốc và phần thảo luận là context: agent brief mới là hợp đồng.

Brief nói rõ **agent nên làm gì**, áp dụng cho cả hai loại: với issue, đó là build thay đổi từ con số không; với PR, đó là phần còn lại phải làm *trên diff hiện có*: hoàn thiện nó, lấp chỗ hổng, xử lý các điểm review. Nguyên tắc giống nhau ở cả hai; ví dụ PR bên dưới cho thấy điểm khác.

## Nguyên tắc

### Bền vững hơn chính xác

Issue có thể nằm ở `ready-for-agent` hàng ngày hay hàng tuần. Codebase sẽ thay đổi trong lúc đó. Viết brief sao cho nó vẫn hữu ích kể cả khi file bị đổi tên, di chuyển hay refactor.

- **Nên** mô tả interface, kiểu dữ liệu và hợp đồng hành vi
- **Nên** nêu tên cụ thể các kiểu, chữ ký hàm, hoặc hình dạng config mà agent cần tìm hoặc sửa
- **Không** tham chiếu đường dẫn file: chúng sẽ lỗi thời
- **Không** tham chiếu số dòng
- **Không** giả định cấu trúc cài đặt hiện tại sẽ giữ nguyên

### Theo hành vi, không theo thủ tục

Mô tả hệ thống nên làm **gì**, không phải cài đặt **thế nào**. Agent sẽ khám phá codebase từ đầu và tự ra quyết định cài đặt.

- **Tốt:** "Kiểu `SkillConfig` nên nhận một trường tuỳ chọn `schedule` có kiểu `CronExpression`"
- **Tệ:** "Mở src/types/skill.ts và thêm trường schedule ở dòng 42"
- **Tốt:** "Khi người dùng chạy `/triage` không có tham số, họ sẽ thấy tóm tắt các issue cần để ý"
- **Tệ:** "Thêm một câu lệnh switch vào hàm handler chính"

### Tiêu chí nghiệm thu đầy đủ

Agent cần biết khi nào là xong. Mọi agent brief phải có tiêu chí nghiệm thu cụ thể, test được. Mỗi tiêu chí phải kiểm chứng được độc lập.

- **Tốt:** "Chạy `gh issue list --label needs-triage` trả về các issue đã qua phân loại ban đầu"
- **Tệ:** "Triage phải chạy đúng"

### Ranh giới phạm vi rõ ràng

Nói rõ cái gì ngoài phạm vi. Việc này ngăn agent mạ vàng (làm thừa) hoặc tự giả định về các tính năng kề bên.

## Mẫu

```markdown
## Agent Brief

**Phân loại:** bug / enhancement
**Tóm tắt:** mô tả một dòng về việc cần xảy ra

**Hành vi hiện tại:**
Mô tả chuyện đang xảy ra hiện giờ. Với bug, đây là hành vi bị hỏng.
Với enhancement, đây là hiện trạng mà tính năng sẽ xây lên trên.

**Hành vi mong muốn:**
Mô tả điều nên xảy ra sau khi agent làm xong.
Cụ thể về các trường hợp biên và điều kiện lỗi.

**Interface chính:**
- `TypeName`: cái gì cần thay đổi và vì sao
- Kiểu trả về của `functionName()`: hiện trả về gì so với lẽ ra phải trả về gì
- Hình dạng config: các tuỳ chọn cấu hình mới cần thêm

**Tiêu chí nghiệm thu:**
- [ ] Tiêu chí 1 cụ thể, test được
- [ ] Tiêu chí 2 cụ thể, test được
- [ ] Tiêu chí 3 cụ thể, test được

**Ngoài phạm vi:**
- Thứ KHÔNG được thay đổi hay xử lý trong issue này
- Tính năng kề bên có vẻ liên quan nhưng là việc riêng
```

## Ví dụ

### Agent brief tốt (bug)

```markdown
## Agent Brief

**Phân loại:** bug
**Tóm tắt:** Cắt ngắn description của skill bị cắt giữa chữ, tạo ra đầu ra hỏng

**Hành vi hiện tại:**
Khi description của skill vượt quá 1024 ký tự, nó bị cắt đúng ở ký tự thứ
1024 bất kể ranh giới từ. Kết quả là các description kết thúc giữa chừng
một từ (vd. "Use when the user wants to confi").

**Hành vi mong muốn:**
Việc cắt ngắn nên ngắt ở ranh giới từ cuối cùng trước 1024 ký tự
và nối thêm "..." để báo là đã bị cắt.

**Interface chính:**
- Trường `description` của kiểu `SkillMetadata`: không cần đổi kiểu,
  nhưng logic kiểm tra/xử lý điền vào nó phải tôn trọng ranh giới từ
- Bất kỳ hàm nào đọc frontmatter của SKILL.md và trích ra description

**Tiêu chí nghiệm thu:**
- [ ] Description dưới 1024 ký tự giữ nguyên
- [ ] Description trên 1024 ký tự bị cắt ở ranh giới từ cuối cùng
      trước 1024 ký tự
- [ ] Description bị cắt kết thúc bằng "..."
- [ ] Tổng độ dài tính cả "..." không vượt quá 1024 ký tự

**Ngoài phạm vi:**
- Thay đổi chính giới hạn 1024 ký tự
- Hỗ trợ description nhiều dòng
```

### Agent brief tốt (enhancement)

```markdown
## Agent Brief

**Phân loại:** enhancement
**Tóm tắt:** Thêm hỗ trợ thư mục `.out-of-scope/` để theo dõi các yêu cầu tính năng bị từ chối

**Hành vi hiện tại:**
Khi một yêu cầu tính năng bị từ chối, issue bị đóng với label `wontfix`
và một comment. Không có bản ghi lâu dài nào về quyết định hay lập luận.
Các yêu cầu tương tự sau này buộc maintainer phải nhớ lại hoặc tìm lại
cuộc thảo luận trước.

**Hành vi mong muốn:**
Các yêu cầu tính năng bị từ chối nên được ghi lại trong các file
`.out-of-scope/<concept>.md`, lưu quyết định, lập luận, và link tới mọi
issue đã yêu cầu tính năng đó. Khi triage issue mới, phải kiểm tra
các file này xem có khớp không.

**Interface chính:**
- Định dạng file Markdown trong `.out-of-scope/`: mỗi file nên có một
  heading `# Tên khái niệm`, một dòng `**Quyết định:**`, một dòng `**Lý do:**`,
  và một danh sách `**Các lần yêu cầu trước:**` kèm link issue
- Quy trình triage nên đọc mọi file `.out-of-scope/*.md` từ sớm
  và so khớp issue mới với chúng theo độ giống về khái niệm

**Tiêu chí nghiệm thu:**
- [ ] Đóng một tính năng là wontfix sẽ tạo/cập nhật một file trong `.out-of-scope/`
- [ ] File có quyết định, lập luận, và link tới issue đã đóng
- [ ] Nếu đã có file `.out-of-scope/` khớp, issue mới được nối vào
      danh sách "Các lần yêu cầu trước" của nó thay vì tạo bản trùng
- [ ] Trong lúc triage, các file `.out-of-scope/` hiện có được kiểm tra và
      đưa ra khi một issue mới khớp với một lần từ chối trước

**Ngoài phạm vi:**
- So khớp tự động (con người xác nhận việc khớp)
- Mở lại các tính năng đã bị từ chối trước đây
- Báo cáo bug (chỉ enhancement bị từ chối mới vào `.out-of-scope/`)
```

### Agent brief tốt (PR)

Với PR, "Hành vi hiện tại" mô tả trạng thái của diff, và brief yêu cầu agent hoàn thiện hoặc sửa nó thay vì build từ đầu.

```markdown
## Agent Brief

**Phân loại:** enhancement
**Tóm tắt:** Hoàn thiện cờ đầu ra `--json` của người đóng góp cho `triage list`

**Hành vi hiện tại:**
PR thêm cờ `--json` để tuần tự hoá danh sách issue thành JSON. Đường chạy
thuận đã chạy và diff khớp với cấu trúc lệnh của dự án. Còn hai chỗ hổng:
lỗi vẫn được in dưới dạng chữ cho người đọc (không phải JSON), và cờ mới
chưa có test nào.

**Hành vi mong muốn:**
Với `--json`, mọi đầu ra (kể cả lỗi) đều là JSON hợp lệ trên stdout,
và exit code của lệnh không đổi. Đầu ra dạng chữ cho người đọc hiện có
giữ nguyên khi không có cờ.

**Interface chính:**
- Đường xử lý lỗi của lệnh nên xuất `{ "error": string }` khi có `--json`
  thay vì thông báo lỗi dạng chữ thường
- Dùng lại serializer mà PR đã thêm; đừng tạo cái thứ hai

**Tiêu chí nghiệm thu:**
- [ ] `triage list --json` xuất JSON hợp lệ cho cả trường hợp thành công lẫn lỗi
- [ ] Exit code khớp với lệnh không dùng JSON
- [ ] Có một test bao phủ đầu ra thành công của `--json` và một trường hợp lỗi
- [ ] Đầu ra mặc định (không JSON) không đổi đến từng byte

**Ngoài phạm vi:**
- Thêm `--json` cho bất kỳ lệnh nào khác
- Thay đổi hình dạng JSON của payload thành công mà PR đã định nghĩa
```

### Agent brief tệ

```markdown
## Agent Brief

**Tóm tắt:** Sửa bug triage

**Cần làm:**
Cái triage bị hỏng. Xem file chính rồi sửa đi.
Hàm quanh dòng 150 có vấn đề.

**File cần sửa:**
- src/triage/handler.ts (dòng 150)
- src/types.ts (dòng 42)
```

Cái này tệ vì:
- Không có phân loại
- Mô tả mơ hồ ("cái triage bị hỏng")
- Tham chiếu đường dẫn file và số dòng, thứ sẽ lỗi thời
- Không có tiêu chí nghiệm thu
- Không có ranh giới phạm vi
- Không mô tả hành vi hiện tại so với hành vi mong muốn
