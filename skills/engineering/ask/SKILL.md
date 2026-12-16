---
name: ask
description: Hỏi skill hoặc luồng nào hợp với tình huống của bạn. Bộ định tuyến cho các skill trong repo này.
disable-model-invocation: true
---

# Ask

Bạn không nhớ hết mọi skill, nên cứ hỏi.

Trước khi nói một skill làm gì hay khuyên bỏ qua một bước, đọc SKILL.md của skill đó: các tóm tắt ở đây chỉ để định hướng.

Một **luồng** (flow) là một con đường đi qua các skill. Hầu hết các con đường chạy dọc theo một **luồng chính**, và có ba **lối nhập** (on-ramp) đổ vào nó. Mọi thứ khác là độc lập, hoặc là một lớp từ vựng chạy bên dưới.

## Luồng chính: ý tưởng → ship

Con đường mà phần lớn công việc đi qua. Bạn có một ý tưởng và muốn nó được làm ra.

1. **`/grilling`** mài sắc ý tưởng bằng cách phỏng vấn. Khi bạn đang **làm việc trong một thư mục làm việc**, nó có trạng thái: giữ lại những gì học được trong `GLOSSARY.md` và các ADR. Không có thư mục làm việc thì nó chỉ hỏi, không ghi gì.
2. **Rẽ nhánh: bạn có giải quyết được mọi câu hỏi chỉ bằng trò chuyện không?** Nếu một câu hỏi cần câu trả lời chạy được (trạng thái, business logic, một giao diện bạn phải nhìn thấy), đi đường vòng qua một prototype, nối bằng **`/handoff`** theo cả hai chiều (prototype nằm trong thư mục riêng, đó chính là việc `/handoff` sinh ra để làm; xem Ranh giới giai đoạn):
   - **`/handoff`** ra ngoài, rồi mở một session mới trỏ vào file đó,
   - **`/prototype`** để trả lời câu hỏi bằng code dùng xong bỏ,
   - **`/handoff`** mang những gì học được quay về, và tham chiếu nó từ luồng ý tưởng ban đầu.
3. **Rẽ nhánh: đây có phải một bản build kéo dài nhiều session không?**
   - **Có** → **`/to-spec`** (biến luồng trao đổi thành một spec), rồi **`/to-tickets`** để chia nó thành các ticket tracer bullet (đạn vạch đường), mỗi ticket khai báo các **cạnh chặn** (blocking edge) của nó. Rồi làm các ticket theo một trong hai cách:
     - **`/implement`** cho từng ticket, **`/clear` context giữa mỗi ticket**. Trên tracker cục bộ, mỗi ticket là một file dưới `.scratch/<feature>/issues/`, làm thủ công theo thứ tự cái chặn trước; trên tracker thật, các cạnh trở thành liên kết chặn gốc của tracker, nên ticket nào có các ticket chặn đã xong thì đều có thể nhận làm. Mỗi lần chạy chỉ cần ticket của nó và spec, nên context của lần trước có thể vứt đi.
     - **`/implement-spec`** cho cả spec trong một lần chạy. Nó đọc các ticket như một **đồ thị tác vụ** (task graph), chạy các subagent cài đặt song song trên **biên** (frontier) các ticket đã sẵn sàng, và đưa mọi thứ về một **branch tích hợp** (integration branch). Dùng nó khi bạn muốn điều phối bản build hơn là tự lái từng ticket.
   - **Không** → **`/implement`** ngay tại đây, trong cùng context window.

   Dù cách nào, code được viết ra bằng cách lái **`/tdd`** (mỗi lần một lát red-green) và khép lại bằng **`/code-review`**, một lượt review hai trục (Standards + Spec) trên diff. `/implement` chạy cả hai cho mỗi ticket; mỗi subagent cài đặt của `/implement-spec` lái `/tdd`, và nó chạy một `/code-review` trên branch tích hợp. Dùng riêng **`/tdd`** khi bạn chỉ muốn làm một hành vi cụ thể theo kiểu test trước mà không cần spec đầy đủ, và dùng riêng **`/code-review`** mỗi khi bạn muốn review một branch hay PR so với một điểm cố định.

   Khi công việc được đưa lên thành pull request, **`/pr`** định hình phần body: hình minh hoạ nhỏ nhất cho thấy thay đổi, bằng chứng trước/sau rằng nó chạy, và đánh giá cửa một chiều hay hai chiều. Nó do model tự gọi, nên agent sẽ dùng nó mỗi khi viết PR.

4. **`/retro`** khép vòng. Sau một bản build, nhất là bản build đi chệch hướng, nó nhìn lại session và đề xuất thay đổi cho **môi trường** của agent, không phải code: các con trỏ điều hướng, kiểm tra tự động, các coding standard mà `/code-review` áp dụng, các file định hướng, công cụ. Lỗi máy móc trở thành kiểm tra tất định; các phán đoán trở thành coding standard. Bản build tiếp theo khi đó bắt đầu từ một môi trường tốt hơn.

### Vệ sinh context

Giữ bước 1–3 trong **một context window liền mạch** (đừng compact hay clear cho tới sau `/to-tickets`) để phần hỏi vặn, spec và ticket đều xây trên cùng một mạch suy nghĩ. Mỗi lần `/implement` sau đó bắt đầu mới, làm việc từ ticket và spec của nó. Chạy `/retro` trong chính session mà nó nhìn lại, trước khi clear; sau khi clear thì trỏ nó vào log của session đó.

Giới hạn ở đây là **smart zone**: khoảng window (~150k token trên các model hàng đầu hiện nay) mà trong đó model vẫn suy luận sắc bén. Nếu một session sắp chạm tới đó trước `/to-tickets`, đừng cố đẩy tiếp khi đã xuống cấp; `/compact` ở ranh giới giai đoạn gần nhất rồi tiếp tục (xem Ranh giới giai đoạn).

## Lối nhập

Một tình huống khởi đầu sinh ra việc, rồi đổ vào luồng chính.

- **Bug và yêu cầu chất đống** → **`/triage`**. Nó đưa issue qua các vai trò triage và tạo ra các issue sẵn sàng cho agent, để **`/implement`** nhận làm sau.

  Triage chỉ dành cho các issue **bạn không tự tạo**: báo cáo bug, yêu cầu tính năng gửi tới, bất cứ thứ gì đến ở dạng thô. Các ticket do `/to-tickets` tạo ra đã sẵn sàng cho agent, nên **đừng triage chúng**.

- **Có gì đó hỏng** → **`/diagnosing-bugs`**. Cho những ca khó: bug không lộ ra khi nhìn qua, lỗi chập chờn, regression lẻn vào giữa hai trạng thái đã biết là tốt. Nó từ chối đưa giả thuyết cho tới khi có một **vòng phản hồi chặt** (một lệnh đã đỏ đúng với *bug này*), rồi sửa kèm một regression test. Khi đã sửa xong, chạy **`/retro`** trong cùng session để hỏi điều gì lẽ ra đã ngăn được bug; nếu phát hiện thật sự là không có seam nào tốt để khoá nó lại, đó là việc của **`/improve-codebase-architecture`**.

- **Một nỗ lực khổng lồ, mù mịt: một dự án greenfield hoặc một tính năng cực lớn, quá to cho một session** → **`/wayfinder`**, luồng đòi hỏi nhiều trí lực nhất ở đây. Khi con đường từ đây tới đích còn chưa nhìn thấy, nó vẽ một **bản đồ chung** gồm các **ticket quyết định** trên issue tracker và giải quyết từng cái một, tạo ra **quyết định, không phải sản phẩm bàn giao**, cho tới khi màn sương được đẩy lùi và con đường rõ ra. Nếu **`/grilling`** mài sắc một ý tưởng bạn giữ được trong một session, thì wayfinder dành cho ý tưởng bạn không giữ được, và nó chậm hơn, đặc hơn, nên chỉ để dành cho đúng trường hợp đó, không bao giờ cho một tính năng đã khoanh vùng rõ.

  Khi bản đồ đã sáng rõ, **nó bàn giao, nó không build**: đổ vào luồng chính tại **`/to-spec`**, nơi gom các quyết định liên kết của bản đồ thành một kế hoạch build được, rồi `/to-tickets` và `/implement` như thường lệ. Vòng thẳng từ bản đồ vào `/implement` là bỏ qua bước gom đó và vứt đi chi tiết đã liên kết, nên chỉ đi thẳng vào `/implement` khi nỗ lực đó hoá ra thực sự nhỏ.

## Sức khoẻ codebase

Không phải làm tính năng, chỉ là bảo trì.

- **`/improve-codebase-architecture`** chạy mỗi khi bạn có chút thời gian rảnh để giữ codebase tốt cho agent làm việc. Nó tìm ra các **cơ hội làm sâu** (deepening); chọn một cái sẽ _sinh ra một ý tưởng_ mà bạn có thể mang vào luồng chính tại `/grilling`. Nó là cuộc khảo sát tìm ra ứng viên; **`/codebase-design`** (bên dưới) là bàn làm việc để bạn thiết kế ứng viên được chọn.

## Từ vựng bên dưới

Hai tài liệu tham chiếu do model tự gọi, chạy *bên dưới* các skill khác, mỗi cái là nguồn sự thật duy nhất cho bộ từ vựng của nó. Dùng trực tiếp khi vấn đề nằm ở **từ ngữ** chứ không phải quy trình; hoặc để các skill ở trên tự kéo chúng vào.

- **`/domain-modeling`**: mài sắc ngôn ngữ *domain* của dự án: chất vấn một thuật ngữ mơ hồ, gỡ một từ bị quá tải ("account" làm ba việc), ghi lại một quyết định khó đảo ngược thành ADR. Đây là kỷ luật chủ động mà `/grilling` dùng để giữ `GLOSSARY.md` là một glossary (bảng thuật ngữ) sạch.
- **`/codebase-design`** là bộ từ vựng deep module (module, interface, độ sâu, seam, adapter, đòn bẩy, tính cục bộ) để thiết kế *hình dạng* của module: nhiều hành vi phía sau một interface nhỏ tại một seam sạch. `/tdd` và `/improve-codebase-architecture` đều nói ngôn ngữ này.

## Ranh giới giai đoạn

Một **giai đoạn** (phase) là một khối việc trong một session: phần hỏi vặn, phần cài đặt, phần QA. Tại **ranh giới** giữa hai giai đoạn bạn có năm lựa chọn, và chọn giữa chúng là quyết định mù mờ nhất trong cả bản đồ này:

- **Continue (Tiếp tục)**: ở yên. Không tốn gì, không mất gì.
- **`/clear`**: làm trống window, khi không có gì ở đây quan trọng với bước tiếp theo.
- **`/handoff`** viết một file markdown mang đi được. Phạm vi hẹp: chỉ cho một **harness mới**, một **thư mục mới**, một **đồng nghiệp**, hoặc tách một việc phụ **giữa giai đoạn**. Thứ nó mang lại là tính di động.
- **Subagent**: gửi một việc khoanh vùng chặt sang window riêng của nó và nhận báo cáo về.
- **`/compact`** nén context này và gieo nó vào một session mới. Đây là **mặc định**, nằm ở đáy cây chứ không phải thứ với tới đầu tiên.

Đọc [PHASE-BOUNDARIES.md](PHASE-BOUNDARIES.md) để xem cây có thứ tự: năm câu hỏi, lý lẽ đằng sau mỗi nhánh, và vì sao cái giá của nguồn gốc khiến **Continue** là cái phải loại trừ đầu tiên. Ra quyết định **tại** ranh giới; giữa giai đoạn thì tiếp tục hoặc tách phần còn lại cho subagent.

## Độc lập

Hoàn toàn nằm ngoài luồng chính.

- **`/grilling` ngoài repo**: cùng cuộc phỏng vấn không khoan nhượng nhưng **không trạng thái**: không lưu gì cục bộ, không dựng `GLOSSARY.md`. Dùng khi bạn mài một kế hoạch, một thiết kế, một bài viết, bất cứ thứ gì không có repo bên dưới. Ép chế độ bằng `/grilling nhanh` (không ghi) hoặc `/grilling docs` (luôn ghi). `/triage`, `/wayfinder` và `/improve-codebase-architecture` cũng chạy nó bên trong.
- **`/prototype`** là một chương trình nhỏ, dùng xong bỏ, trả lời một câu hỏi thiết kế: mô hình trạng thái này có ổn không, hay giao diện này nên trông thế nào. Dùng xong bỏ là ràng buộc về cách viết code, không phải lời hứa sẽ huỷ nó: câu trả lời được đưa vào code thật, còn bản prototype được giữ lại làm **nguồn gốc** trên một branch `prototype/<name>` tách từ main, được trỏ tới từ issue cài đặt. Nó là đường vòng ở bước 2 của luồng chính, nhưng dùng nó bất cứ khi nào một câu hỏi thiết kế khó chốt trên giấy.
- **`/research`**: giao việc đọc tài liệu cho một **agent chạy nền**: nó điều tra một câu hỏi dựa trên **nguồn gốc**, rồi để lại một file Markdown có trích dẫn trong repo. Bạn cứ làm việc tiếp trong lúc nó đọc. File nó tạo ra là thứ để mang *vào* luồng chính tại `/grilling`, vì research nuôi suy nghĩ chứ không thay thế suy nghĩ.
- **`/to-questionnaire`** dùng khi thứ đang chặn bạn không nằm trong đầu bạn hay trong codebase mà nằm trong đầu **người khác**, và nó viết cho họ một bảng câu hỏi để điền. Nó là nghịch đảo của `/grilling`: thay vì phỏng vấn bạn về chủ đề, nó phỏng vấn bạn về **việc gửi** (gửi cho ai, bạn cần nhận lại gì) và nhắm câu hỏi vào chỗ còn thiếu. Thứ nhận về là nguyên liệu cho `/grilling` hoặc `/to-spec`.
- **`/wizard`** dành cho những bước chỉ **con người** làm được: cấp phát hạ tầng, thiết lập credential hay CI secret, bấm qua một dashboard bên thứ ba lạ lẫm, chạy một migration hay cutover một lần. Nó sinh ra một bash script tương tác mở từng URL, lấy từng giá trị, và ghi vào `.env` và GitHub secrets, để quy trình đó không còn là thứ bạn phải giải thích lại cho agent mỗi lần. Do model tự gọi, nên agent dùng nó ngay khi đụng phải bức tường mà chỉ bạn mới qua được. Nếu agent tự làm được thì nó nên tự làm; cái này dành cho chỗ thực sự cần con người trong vòng lặp.
- **`/wait-what`** là liều sửa cho một tin nhắn không truyền đạt được. Dùng nó giữa cuộc trò chuyện, bên trong bất kỳ skill nào khác, và agent sẽ trình bày lại điều nó vừa nói kèm phần context bạn còn thiếu, bằng ngôn ngữ dễ hiểu, dùng từ vựng trong `GLOSSARY.md`. Nó có tác dụng sau sự việc; `/grilling` là thuốc phòng từ đầu, vì một ngôn ngữ chung thống nhất sớm là thứ ngăn biệt ngữ xuất hiện ngay từ đầu.
- **`/teach`**: học một khái niệm qua nhiều session, dùng thư mục hiện tại làm không gian làm việc có trạng thái.
- **`/writing-for-agents`** là tài liệu tham chiếu để viết tài liệu cho agent đọc: skill, AGENTS.md, các tài liệu được trỏ tới.

## Điều kiện tiên quyết

**`/setup-skills`**: chạy trước luồng engineering đầu tiên của bạn để cấu hình issue tracker, các label triage, và bố cục tài liệu mà các skill khác giả định. Issue tracker tuỳ biến cũng dùng được.
