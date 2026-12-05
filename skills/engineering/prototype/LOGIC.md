# Prototype logic

Một file HTML duy nhất, tự chứa (một **demo có thể chia sẻ**) cho phép bất kỳ ai điều khiển một state model bằng cách bấm nút. Dùng khi câu hỏi là về **business logic, chuyển trạng thái, hoặc hình dạng dữ liệu**: loại thứ trông hợp lý trên giấy nhưng chỉ lộ ra là sai khi bạn đẩy nó qua các trường hợp thật.

Vì nó chỉ là một file, không cần cài gì, bạn có thể đưa nó cho người không phải dev (designer, PM, chuyên gia domain) và để họ tự cảm nhận model. Nên nó nói ngôn ngữ của họ, không phải ngôn ngữ của code.

## Khi nào đây là hình dạng đúng

- "Tôi không chắc state machine này có xử lý được trường hợp biên khi X rồi Y không."
- "Data model này có thực sự cho tôi biểu diễn được trường hợp mà..."
- "Tôi muốn cảm nhận API nên trông thế nào trước khi viết nó."
- Bất cứ khi nào ai đó muốn **bấm nút và nhìn state thay đổi**.

Nếu câu hỏi là "cái này nên trông thế nào," đây là nhánh sai. Dùng [UI.md](UI.md).

## Quy trình

### 1. Nêu câu hỏi

Trước khi viết code, viết ra state model nào và câu hỏi nào bạn đang làm prototype. Một đoạn văn, ở đầu demo (trong một phần giới thiệu nhìn thấy được, không chỉ là comment). Một prototype logic trả lời sai câu hỏi là phí hoàn toàn, nên hãy nêu câu hỏi rõ ràng để có thể kiểm tra lại sau, dù người dùng đang xem ngay lúc này hay quay lại xem khi AFK.

### 2. Cô lập logic trong một module có thể bê đi được

Đặt phần logic thật (phần đang trả lời câu hỏi) trong một khối `<script>` duy nhất, viết như một module nhỏ, thuần, có thể nhấc ra và thả vào codebase thật sau này. Trang bao quanh nó là đồ dùng xong bỏ; module này thì không.

Hình dạng đúng tuỳ vào câu hỏi:

- **Một reducer thuần**: `(state, action) => state`. Hợp khi các action là sự kiện rời rạc và state là một giá trị duy nhất.
- **Một state machine**: các trạng thái và chuyển trạng thái tường minh. Hợp khi "action nào hiện giờ còn hợp lệ" là một phần của câu hỏi.
- **Một nhóm nhỏ các hàm thuần** trên một kiểu dữ liệu đơn giản. Hợp khi không có state hiện tại ngầm định, chỉ có các phép biến đổi.
- **Một class hoặc module với bề mặt method rõ ràng** khi logic thực sự sở hữu state nội bộ liên tục.

Chọn hình dạng hợp nhất với câu hỏi đang được hỏi, *không phải* hình dạng dễ nối vào trang nhất. Giữ nó thuần: không DOM, không `document`, không handler của nút nào thò tay vào trong. Trang gọi vào nó; không có gì chảy theo chiều ngược lại. Đây là điều khiến prototype còn hữu ích sau khi hết vòng đời của chính nó: khi câu hỏi đã được trả lời, bộ reducer / machine / hàm đã kiểm chứng tự nhấc được sang module thật.

### 3. Dựng file HTML có thể chia sẻ

Một file, HTML/CSS/JS thuần: không framework, không bundler, không server, mọi thứ inline để nó mở được bằng nhấp đúp và vẫn chạy khi bị gửi qua Zalo hay email vòng vòng. Ai cũng phải chạy được nó chỉ bằng cách mở ra.

Viết cho người không phải dev. Mọi nhãn đều bằng **ngôn ngữ domain**, không phải ngôn ngữ code: nút và state đọc lên giống nghiệp vụ, không giống reducer. Giải thích bằng lời thường chuyện gì đang xảy ra.

Bố trí với phân cấp rõ ràng, từ trên xuống dưới:

1. **Tiêu đề và một dòng giải thích** demo này cho bạn khám phá điều gì (câu hỏi từ bước 1).
2. **State hiện tại**: toàn bộ state liên quan, render thành một panel dễ đọc (các trường có nhãn, không phải dump JSON thô), render lại sau mỗi cú bấm để thấy được thay đổi. Ở chỗ nào giúp người không phải dev theo dõi dễ hơn, chỉ rõ cái gì vừa thay đổi.
3. **Nút bấm tự do (free-play)**: mỗi action một nút, lúc nào cũng dùng được, để ai cũng có thể chọc vào model theo bất kỳ thứ tự nào. Mỗi cú bấm dispatch action của nó và render lại state.
4. **Lượt chạy có hướng dẫn (guided walkthrough)**: một bộ **kịch bản (scenario)**, mỗi kịch bản một tab. Mỗi tab chứa một mô tả ngắn bằng lời thường về kịch bản (tình huống nó dựng lên và cần để ý điều gì) và bên dưới là các **nút cần bấm** theo thứ tự cho kịch bản đó. Mỗi bước là một nút thật: bấm vào thì thực hiện action đó và chuyển sang bước kế tiếp. Bắt đầu một lượt chạy sẽ reset về một trạng thái khởi đầu đã biết để kịch bản chạy giống nhau mọi lần.

Chọn những kịch bản thể hiện các trường hợp khó nhằn, những trường hợp khó suy luận trên giấy: happy path, một trường hợp biên hóc búa, một lần thử làm điều đáng lẽ phải bị cấm.

Giữ cho nó đẹp nhưng tiết chế: typography sạch, khoảng cách rộng rãi, một màu nhấn. Không animation, không trò mèo: không có gì tranh chỗ với state và các nút.

### 4. Bàn giao

Gửi file cho họ, hoặc mở nó cho họ. Họ sẽ bấm qua các lượt chạy có hướng dẫn và bấm tự do lúc nào rảnh; những khoảnh khắc thú vị là khi họ nói "khoan, cái này đáng lẽ không thể xảy ra" hoặc "ơ, tôi cứ tưởng X sẽ khác"; đó là những bug trong _ý tưởng_, và đó chính là toàn bộ mục đích. Nếu họ muốn thêm action hay kịch bản mới, thêm vào. Prototype thì tiến hoá.

### 5. Lưu lại câu trả lời và prototype

Khi prototype đã trả lời xong câu hỏi, lưu lại câu trả lời, rồi lưu prototype theo cách [SKILL](SKILL.md) mô tả. Phần ánh xạ riêng cho logic: bộ reducer / machine / hàm đã kiểm chứng được nhấc sang module thật (quyết định, đã được hấp thụ); phần vỏ HTML đi theo sang branch dùng xong bỏ, nơi giữ prototype như một nguồn sơ cấp, và vì là một file tự chứa nên ở đó nó vẫn chạy lại được dễ dàng.

## Anti-pattern

- **Đừng thêm test.** Một prototype cần test thì không còn là prototype nữa.
- **Đừng nối nó vào database thật.** Dùng state in-memory trừ khi câu hỏi cụ thể là về persistence.
- **Đừng tổng quát hoá.** Không có "lỡ sau này muốn hỗ trợ X thì sao." Prototype trả lời một câu hỏi.
- **Đừng trộn lẫn logic và trang với nhau.** Nếu module thuần tham chiếu tới DOM, `document`, hay handler của nút, nó không còn nhấc ra được nữa. Giữ trang là một lớp vỏ mỏng bọc ngoài một module thuần.
- **Đừng với tới framework, bundler, hay server.** Một file người nhận nhấp đúp là chạy; một app React hay một dev server phá hỏng tính "có thể chia sẻ".
- **Đừng đưa vỏ HTML lên production.** Trang được tối ưu để bấm tay qua từng bước. Module logic phía sau nó mới là phần đáng giữ.
