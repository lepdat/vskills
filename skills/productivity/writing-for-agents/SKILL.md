---
name: writing-for-agents
description: Viết tài liệu cho agent. Dùng khi tạo hoặc sửa skill, hoặc chỉnh AGENTS.md hay CLAUDE.md; cả khi người dùng nói "viết skill", "sửa prompt cho agent".
---

Tài liệu tham chiếu cho việc viết bất kỳ tài liệu nào agent tiêu thụ: một skill, một `AGENTS.md` / `CLAUDE.md`, một tài liệu được với tới qua con trỏ. Cách đóng gói khác nhau; cách viết thì không: cùng những đòn bẩy làm mỗi cái trở nên dự đoán được, vì agent đi cùng một _quy trình_ mỗi lần chạy chứ không phải tạo ra cùng một đầu ra.

Khi tài liệu bạn đang viết là một skill, đọc [`SKILL-MECHANICS.md`](SKILL-MECHANICS.md) để biết về frontmatter, lựa chọn cách gọi, và router skill.

## Con trỏ ngữ cảnh

Một **con trỏ ngữ cảnh (context pointer)** là một tham chiếu nằm trong context của agent, gọi tên một tài liệu nằm ngoài context và mã hoá điều kiện để với tới nó. Description của một skill là một con trỏ; một dòng trong `AGENTS.md` gọi tên một tài liệu cũng là cùng một thứ. _Cách diễn đạt_ của con trỏ, chứ không phải đích của nó, quyết định khi nào agent với tới tài liệu, và đáng tin đến đâu. Một đích bắt buộc phải có mà nằm sau một con trỏ diễn đạt yếu là một bug phương sai (variance bug): mài sắc cách diễn đạt trước, và chỉ nhúng thẳng tài liệu vào nếu mài sắc không ăn thua.

Một con trỏ làm hai việc: nói tài liệu đó là gì, và liệt kê các **nhánh (branch)** cần kích hoạt việc với tới nó (một nhánh là một trường hợp riêng biệt mà tài liệu xử lý, nên các lần chạy khác nhau đi các đường khác nhau qua nó). Mỗi chữ của một con trỏ luôn được nạp đều tốn phí ở mọi lượt, nên nó đáng bị cắt tỉa còn gắt hơn cả phần thân:

- **Đẩy từ dẫn dắt lên đầu**: con trỏ chính là nơi nó làm việc kích hoạt.
- **Một trigger cho mỗi nhánh.** Các từ đồng nghĩa đặt lại tên cho cùng một nhánh là một nhánh viết hai lần; gộp chúng lại và chỉ giữ các nhánh thật sự khác nhau.
- **Cắt phần danh tính mà phần thân đã mang.**

## Hai loại tải

Mỗi tài liệu và con trỏ bạn thêm vào đều tiêu một trong hai ngân sách:

- **Tải ngữ cảnh (context load)** là cái giá của tài liệu luôn được nạp đè lên cửa sổ của agent: một dòng `AGENTS.md`, một description của skill, bất cứ thứ gì nằm trong context ở mọi lượt, tiêu token và sự chú ý dù có kích hoạt hay không.
- **Tải nhận thức (cognitive load)** là cái giá đè lên con người: có những tài liệu nào và khi nào với tới từng cái. Con người là bảng mục lục. Không phải chi phí để tối thiểu hoá: nó là cái giá của quyền chủ động của con người; tiêu nó ở chỗ phán đoán của con người quan trọng, bỏ nó ở chỗ không quan trọng.

Tài liệu chỉ được với tới qua một con trỏ thoát được tải ngữ cảnh với cái giá là dòng của chính con trỏ; tài liệu không có con trỏ nào thì đè hoàn toàn lên tải nhận thức.

## Thứ bậc thông tin

Một tài liệu được dựng từ hai loại nội dung: **bước (step)** (các hành động có thứ tự agent thực hiện) và **tham chiếu (reference)** (định nghĩa, quy tắc, sự kiện được tra khi cần). Hai loại trộn tự do: toàn bước (một công thức), toàn tham chiếu (bộ quy tắc của một buổi review, chính skill này), hoặc cả hai. Quyết định cốt lõi là mỗi mảnh nằm ở đâu trên **thứ bậc thông tin (information hierarchy)**, một cái thang xếp hạng theo mức agent cần tài liệu đó ngay lập tức đến đâu:

1. **Bước trong file** là tầng chính: agent làm gì, theo thứ tự.
2. **Tham chiếu trong file** được tra khi cần. Thường là một tập ngang hàng phẳng hợp lý (mọi quy tắc của một buổi review trên cùng một bậc), đó là cách sắp xếp ổn, không phải mùi code.
3. **Tham chiếu được tách ra (disclosed reference)** bị đẩy ra một file riêng, được với tới qua một con trỏ ngữ cảnh, chỉ nạp khi con trỏ kích hoạt. Trải từ một file anh em trong cùng thư mục đến tham chiếu hoàn toàn bên ngoài, nằm ở đâu cũng được và tài liệu nào cũng trỏ tới được.

Đẩy xuống quá ít thì phần trên phình to; đẩy quá nhiều thì bạn giấu mất thứ agent thật sự cần. Sự giằng co đó chính là toàn bộ quyết định.

**Tiết lộ dần (progressive disclosure)** là bước đi xuống thang (ra khỏi file chính và nằm sau một con trỏ) để phần trên vẫn dễ đọc. Không phải chủ yếu là tối ưu token: đó là cách bảo vệ thứ bậc. Phân nhánh là phép thử sạch nhất cho việc tách: nhúng thẳng thứ mọi nhánh cần, và đẩy ra sau con trỏ thứ chỉ một số nhánh với tới. Khi tài liệu có bước, tham chiếu trong file lẽ ra phải tách ra sẽ chôn vùi các bước và biến việc chú ý tới chúng thành tung đồng xu: một đòn bẩy phương sai, không chỉ là chuyện dễ đọc.

**Đặt cạnh nhau (co-location)** là người bạn đồng hành bên trong file: thang quyết định một mảnh nằm _sâu tới đâu_, còn đặt cạnh nhau quyết định _thứ gì nằm cạnh nó_ khi đã ở đó. Giữ định nghĩa, quy tắc và lưu ý của một khái niệm dưới cùng một tiêu đề thay vì rải rác, để đọc một phần là kéo theo các phần lân cận. Phép thử: tài liệu phải đọc giống tài liệu được viết cho agent. Tài liệu được gom nhóm đọc như vậy; tài liệu rải rác thì không. (Khác với lặp lại: lặp lại là một nghĩa xuất hiện ở hai chỗ; rải rác là một nghĩa bị xé ra nhiều chỗ.)

**Phình lan (sprawl)** là kiểu thất bại ở đây: một tài liệu đơn giản là quá dài, kể cả khi mọi dòng đều còn sống và không trùng lặp. Sự chú ý mỏng đi trên phần thừa, và mỗi dòng thêm là một dòng nữa phải giữ cho còn liên quan. Cách chữa là cái thang: tách tham chiếu ra sau con trỏ, và chia theo nhánh hoặc theo trình tự để mỗi đường chỉ mang thứ nó cần.

## Bước và tiêu chí hoàn thành

Mỗi bước kết thúc bằng một **tiêu chí hoàn thành (completion criterion)**, điều kiện cho agent biết việc đã xong. Hai thuộc tính biến nó thành đòn bẩy:

- **Độ rõ**: agent có phân biệt được xong với chưa xong không? Một giới hạn mơ hồ ("đạt được sự hiểu") mời gọi **hoàn thành sớm (premature completion)**: kết thúc bước trước khi nó thật sự xong, sự chú ý trượt sang việc _được xong_. Các bước còn thấy được ở phía trước (các **bước sau hoàn thành (post-completion steps)**) tạo ra lực kéo; độ rõ của tiêu chí là lực cản. Phòng thủ theo thứ tự: **mài sắc giới hạn trước** (cục bộ và rẻ); chỉ khi nó mơ hồ không thể giảm được _và_ bạn quan sát thấy sự vội vàng, mới giấu các bước sau bằng cách tách trình tự. Giấu chỉ có tác dụng qua một ranh giới context thật (một handoff hoặc một lần dispatch subagent; một lời gọi inline để các bước sau vẫn nằm trong context và chẳng xoá được gì).
- **Mức đòi hỏi**: nó đòi bao nhiêu. "Mọi model bị sửa đều đã được tính đến" ép làm kỹ, còn "tạo danh sách thay đổi" thì không. Mức đòi hỏi quyết định **phần việc chân tay (legwork)** (việc đào bới agent làm bên trong công việc, tiềm ẩn trong cách diễn đạt chứ không được viết thành một bước riêng), và nó không gắn với bước: "mọi quy tắc đều đã áp dụng" ràng buộc một khối tham chiếu phẳng y như "mọi bước đều đã làm" ràng buộc một trình tự, đó là cách một tài liệu toàn tham chiếu vẫn mang được một chuẩn về độ đầy đủ.

Tiêu chí mạnh nhất vừa kiểm tra được vừa đầy đủ.

## Khi nào nên tách

Tách một tài liệu thành hai sẽ tiêu một trong hai loại tải, nên chỉ tách khi đường cắt đáng giá:

- **Theo trình tự**: tách một chuỗi bước khi các bước sau hoàn thành dụ agent làm vội bước trước mặt. Giữ chúng khỏi tầm nhìn sẽ đẩy agent làm nhiều legwork hơn cho việc hiện tại. Coi chừng chiều ngược lại: gộp các trình tự sẽ phơi các bước sau của mỗi bước ra trước những gì theo sau, mời gọi hoàn thành sớm.
- **Theo cách gọi**, riêng cho skill: xem [`SKILL-MECHANICS.md`](SKILL-MECHANICS.md).

## Từ dẫn dắt

Một **từ dẫn dắt (leading word)** là một khái niệm gọn đã sống sẵn trong dữ liệu pretraining của model, mà agent dùng để suy nghĩ khi chạy tài liệu (_lesson_, _fog of war_, _tracer bullets_). Lặp lại dưới dạng một token, không bao giờ dưới dạng một câu, nó tích luỹ một định nghĩa phân tán và neo cả một vùng hành vi bằng ít token nhất, nhờ huy động các tiên nghiệm (prior) model đã có. Tự đặt từ riêng cũng được nếu bạn định nghĩa rõ, nhưng một từ bịa ra không huy động được tiên nghiệm nào: thứ một từ có sẵn trong pretraining cho không, bạn phải trả bằng token định nghĩa; hãy tìm một từ có sẵn trước.

Nó neo hai lần. Trong phần thân, ở _thực thi_: agent với tới cùng một hành vi mỗi lần từ đó xuất hiện, và bên trong tham chiếu phẳng nó dồn sự chú ý vào một loại thứ cần tìm. Trong một con trỏ, ở _kích hoạt_: khi cùng một từ sống trong prompt, tài liệu, và codebase của bạn, agent nối ngôn ngữ chung đó với tài liệu và với tới nó đáng tin hơn.

Săn cơ hội refactor bằng từ dẫn dắt. Một bộ ba được viết ra đầy đủ ở ba chỗ, một con trỏ tốn cả câu để ám chỉ một ý. Mỗi cái là một đoạn đang van xin được gộp lại thành một token duy nhất:

- "nhanh, tất định, ít overhead" → _tight_ (một vòng lặp _tight_).
- "một vòng lặp mà bạn tin" → _red_, biến một cổng mơ hồ thành một trạng thái nhị phân quan sát được (vòng lặp chuyển _red_ trên bug, hoặc không).

Bạn thắng hai lần: ít token hơn, và một cái móc sắc hơn để agent treo suy nghĩ lên. Mặc định rằng mọi tài liệu đang mang những câu nói lại mà từ dẫn dắt có thể cho nghỉ hưu. Đi tìm chúng.

**Phủ định (negation)** là kiểu thất bại nằm cạnh đòn bẩy này: lái bằng lệnh cấm sẽ kéo hành vi bị cấm vào context và làm nó _dễ_ xuất hiện hơn, không phải ít hơn. _Đừng nghĩ đến con voi_, và con voi là tất cả những gì còn lại; phép phủ định là một bổ ngữ yếu bị khái niệm được kích hoạt mạnh đè bẹp, nên lệnh cấm bị đọc nửa vời thành chỉ thị làm điều đó. Prompt theo hướng **khẳng định**: nêu hành vi đích ("viết comment một dòng") để hành vi bị cấm không bao giờ được nhắc tới. Một lệnh cấm chỉ đáng có mặt khi là rào chắn cứng mà bạn không thể diễn đạt theo hướng khẳng định; kể cả lúc đó, ghép nó với đích khẳng định để sự chú ý rơi vào việc cần làm.

## Cắt tỉa

- Giữ mỗi nghĩa ở một **nguồn sự thật duy nhất (single source of truth)**: một chỗ có thẩm quyền, để thay đổi hành vi chỉ là sửa một chỗ. **Lặp lại (duplication)** (cùng một nghĩa ở nhiều hơn một chỗ) tốn công bảo trì và token, và thổi phồng độ nổi bật của một nghĩa trên thang vượt quá thứ hạng thật của nó. (Là phiên bản ngược vô tình của từ dẫn dắt, vốn cố ý lặp một token, không bao giờ lặp nghĩa.)
- **Môi trường (environment)** cũng là một nguồn sự thật (script trong `package.json`, file config, bố cục thư mục, output của `--help`), và một tài liệu nói lại nó là một **cache**: bản sao của một lần tra cứu, chỉ đáng tải khi việc tra cứu tốn kém. Cache những gì agent không thể tìm thấy bằng cách nhìn: quy ước không thành văn, lý do đằng sau một lựa chọn, cái bẫy mà không config nào thú nhận. Để những tra cứu một file, một lệnh cho môi trường lo, ở đó chúng không thể lỗi thời.
- Kiểm tra từng dòng về **mức liên quan (relevance)**: nó còn dính tới việc tài liệu làm không? Một dòng mất liên quan vì chưa bao giờ dính tới nhiệm vụ (chỉ là diễn giải, hoặc một nhánh lẽ ra phải tách ra) hoặc vì lỗi thời khi hành vi hay thế giới nó mô tả thay đổi. Tài liệu ngắn hơn dễ giữ liên quan hơn. Không có kỷ luật cắt tỉa thì số phận mặc định là **trầm tích (sediment)**: các lớp lỗi thời lắng xuống vì thêm thì cảm thấy an toàn còn xoá thì cảm thấy rủi ro, cho đến khi bạn phải khoan xuyên qua chúng để tìm thứ còn sống.
- Săn **no-op** từng câu một: một chỉ thị mà model vốn đã tuân theo mặc định là trả tải để chẳng nói gì. Phép thử (nó có thay đổi hành vi so với mặc định không?) phụ thuộc vào model, không phụ thuộc vào người đọc: hai người bất đồng về một no-op là bất đồng về hành vi mặc định, và giải quyết bằng cách chạy tài liệu, không phải tranh luận. Khi một câu trượt phép thử, xoá cả câu thay vì gọt bớt chữ. Phép thử cũng chấm điểm từ dẫn dắt: một từ quá yếu để thắng mặc định (_be thorough_ khi agent vốn đã khá kỹ) là một no-op, và cách sửa là một từ mạnh hơn (_relentless_), không phải một kỹ thuật khác.
