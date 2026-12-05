---
name: improve-codebase-architecture
description: Quét codebase tìm cơ hội làm sâu (deepening), trình bày chúng thành một báo cáo HTML trực quan, rồi hỏi vặn (grill) kỹ ứng viên mà bạn chọn.
disable-model-invocation: true
---

# Improve Codebase Architecture

Chỉ ra những chỗ ma sát (friction) trong kiến trúc và đề xuất **cơ hội làm sâu**: những đợt refactor biến shallow module thành deep module. Mục tiêu là dễ test và dễ cho AI đọc hiểu.

Lệnh này được _định hướng_ bởi domain model của dự án và xây trên một bộ từ vựng thiết kế chung:

- Gọi công cụ Skill với "codebase-design" để lấy bộ từ vựng kiến trúc (**module**, **interface**, **depth (độ sâu)**, **seam**, **adapter**, **leverage (đòn bẩy)**, **locality (tính cục bộ)**) và các nguyên tắc của nó (phép thử xoá (deletion test), "interface là bề mặt test", "một adapter = seam giả định, hai = seam thật"). Dùng đúng các thuật ngữ này trong mọi đề xuất, và đừng trôi sang "component," "service," "API," hay "boundary."
- Ngôn ngữ domain trong `GLOSSARY.md` đặt tên cho những seam tốt; các ADR trong `docs/adr/` ghi lại những quyết định mà lệnh này không được cãi lại.

## Quy trình

### 1. Khám phá

**Khoanh phạm vi trước khi quét: YAGNI.** Làm sâu một module có lợi vì nó làm các thay đổi sau này trên module đó dễ hơn, nên hãy dồn trọng số vào những phần codebase mới thay đổi gần đây. Quyết định nhìn *ở đâu* trước khi nhìn:

- Nếu người dùng đã chỉ hướng (một module, một subsystem, một điểm đau), theo hướng đó, và bỏ qua phần suy luận bên dưới.
- Nếu không, lần ngược một đoạn dài lịch sử commit (`git log --oneline`) để tìm các điểm nóng của codebase, những file và khu vực cứ lặp đi lặp lại, và để những đường dẫn đó hút sự chú ý của bạn trước. Nếu thay đổi rải rác không có điểm nóng rõ ràng, mở rộng lưới.

Đọc glossary (bảng thuật ngữ) domain của dự án (`GLOSSARY.md`) và mọi ADR thuộc khu vực bạn đang động vào trước.

Sau đó tạo một subagent để đi khắp codebase. Đừng theo các heuristic cứng nhắc; khám phá một cách tự nhiên và ghi lại những chỗ bạn thấy ma sát:

- Ở đâu việc hiểu một khái niệm đòi hỏi nhảy qua lại giữa nhiều module nhỏ?
- Ở đâu module là **shallow**, với interface phức tạp gần bằng phần cài đặt (implementation)?
- Ở đâu các hàm thuần bị tách ra chỉ để dễ test, nhưng bug thật lại nấp trong cách chúng được gọi (không có **tính cục bộ**)?
- Ở đâu các module dính chặt nhau rò rỉ qua seam của chúng?
- Phần nào của codebase chưa có test, hoặc khó test qua interface hiện tại?

Áp **phép thử xoá** cho mọi thứ bạn nghi là shallow: xoá nó đi thì độ phức tạp có tập trung lại không, hay chỉ bị dời chỗ? Một câu "có, tập trung lại" là tín hiệu bạn cần.

### 2. Trình bày ứng viên thành báo cáo HTML

Ghi một file HTML tự chứa (self-contained) vào thư mục temp của hệ điều hành để không có gì rơi vào repo. Xác định thư mục temp từ `$TMPDIR`, nếu không có thì dùng `/tmp` (hoặc `%TEMP%` trên Windows), và ghi vào `<tmpdir>/architecture-review-<timestamp>.html` để mỗi lần chạy có một file mới. Mở nó cho người dùng (`xdg-open <path>` trên Linux, `open <path>` trên macOS, `start <path>` trên Windows) và báo cho họ đường dẫn tuyệt đối.

Báo cáo dùng **Tailwind qua CDN** cho layout và styling, và **Mermaid qua CDN** cho sơ đồ ở chỗ một graph/flow/sequence truyền đạt cấu trúc một cách đáng tin cậy. Trộn Mermaid với hình minh hoạ CSS/SVG tự vẽ: dùng Mermaid khi quan hệ có dạng đồ thị (call graph, dependency, sequence), và dùng div/SVG tự dựng khi bạn muốn thứ gì đó mang tính biên tập hơn (sơ đồ khối lượng, mặt cắt, hiệu ứng thu gọn). Mỗi ứng viên có một **hình minh hoạ trước/sau**. Hãy trực quan.

Với mỗi ứng viên, render một card gồm:

- **Files**: những file/module nào liên quan
- **Problem**: vì sao kiến trúc hiện tại đang gây ma sát
- **Solution**: mô tả bằng lời thường những gì sẽ thay đổi
- **Benefits**: giải thích theo tính cục bộ và đòn bẩy, và test sẽ tốt lên thế nào
- **Before / After diagram**: đặt cạnh nhau, vẽ tay riêng, minh hoạ sự nông (shallowness) và việc làm sâu
- **Recommendation strength**: một trong `Strong`, `Worth exploring`, `Speculative`, render thành badge

Kết thúc báo cáo bằng một section **Top recommendation**: ứng viên nào bạn sẽ xử lý trước và vì sao.

**Dùng từ vựng của GLOSSARY.md cho domain, và từ vựng của `/codebase-design` cho kiến trúc.** Nếu `GLOSSARY.md` định nghĩa "Order," hãy nói "module tiếp nhận Order," chứ không nói "FooBarHandler," và không nói "Order service."

**Xung đột với ADR**: nếu một ứng viên mâu thuẫn với một ADR hiện có, chỉ nêu nó ra khi ma sát đủ thật để đáng xem lại ADR đó. Đánh dấu rõ trong card (ví dụ một callout cảnh báo: _"mâu thuẫn với ADR-0007, nhưng đáng mở lại vì…"_). Đừng liệt kê mọi đợt refactor lý thuyết mà ADR cấm.

Xem [HTML-REPORT.md](HTML-REPORT.md) để có khung HTML đầy đủ, các mẫu sơ đồ, và hướng dẫn styling.

KHÔNG đề xuất interface ở bước này. Sau khi ghi file xong, hỏi người dùng: "Bạn muốn khám phá ứng viên nào trong số này?"

### 3. Vòng hỏi vặn

Khi người dùng chọn một ứng viên, gọi công cụ Skill với "grilling" để cùng họ đi qua cây quyết định: ràng buộc, dependency, hình dạng của module đã làm sâu, những gì nằm sau seam, test nào sống sót.

Các tác động phụ diễn ra ngay khi quyết định dần rõ; gọi công cụ Skill với "domain-modeling" để giữ domain model luôn cập nhật trong lúc làm:

- **Đặt tên cho module đã làm sâu theo một khái niệm chưa có trong `GLOSSARY.md`?** Thêm thuật ngữ đó vào `GLOSSARY.md`. Chỉ tạo file khi cần nếu nó chưa tồn tại.
- **Làm rõ một thuật ngữ mơ hồ trong lúc trao đổi?** Cập nhật `GLOSSARY.md` ngay tại đó.
- **Người dùng bác ứng viên với một lý do mang tính nền tảng?** Đề nghị ghi một ADR, theo kiểu: _"Có muốn tôi ghi lại điều này thành ADR để các lần rà kiến trúc sau không đề xuất lại nó không?"_ Chỉ đề nghị khi lý do đó thực sự cần cho người khám phá sau này để tránh đề xuất lại cùng một thứ; bỏ qua những lý do nhất thời ("giờ chưa đáng") và những lý do hiển nhiên.
- **Muốn khám phá các interface thay thế cho module đã làm sâu?** Gọi công cụ Skill với "codebase-design" và dùng mẫu subagent song song design-it-twice của nó.
