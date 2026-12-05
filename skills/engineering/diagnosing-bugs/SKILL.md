---
name: diagnosing-bugs
description: Vòng chẩn đoán cho bug khó và regression về hiệu năng. Dùng khi người dùng nói "diagnose"/"debug this" hoặc "debug giúp", "tìm lỗi", "chẩn đoán", hoặc báo cái gì đó hỏng/văng lỗi/fail/chậm.
---

# Chẩn đoán bug

Một quy trình kỷ luật cho bug khó. Chỉ bỏ qua giai đoạn nào khi có lý do rõ ràng.

Khi khám phá codebase, đọc `GLOSSARY.md` (nếu có) để có mô hình tư duy rõ ràng về các module liên quan, và kiểm tra các ADR trong vùng bạn đang động vào.

## Che thông tin nhạy cảm

Skill này bắt bạn đưa ra lệnh, output và các artifact thu được. **Che mọi secret trước**: viết `<REDACTED>` vào chỗ của nó. Dựng vòng lặp dựa trên biến môi trường, để credential nằm trong môi trường chứ không nằm trong thứ bạn đưa ra. Artifact thu được thường mang header xác thực: chỉ trích những dòng mang tín hiệu.

Nếu output đã che không đủ để chẩn đoán bug, nói rõ điều đó và hỏi người dùng.

## Giai đoạn 1: Dựng vòng phản hồi

**Đây chính là skill.** Mọi thứ khác đều là cơ học. Nếu bạn có một tín hiệu pass/fail **chặt** cho bug (một tín hiệu chuyển đỏ với _đúng_ bug này), bạn sẽ tìm ra nguyên nhân; bisect, kiểm chứng giả thuyết, và gắn instrument đều chỉ là tiêu thụ tín hiệu đó. Nếu không có nó, nhìn code bao lâu cũng không cứu được bạn.

Dồn công sức ở đây nhiều hơn hẳn mọi chỗ khác. **Quyết liệt. Sáng tạo. Không chịu bỏ cuộc.**

### Các cách dựng, đại khái theo thứ tự này

1. **Test fail** ở bất kỳ seam nào chạm tới được bug: unit, integration, e2e.
2. **Script curl / HTTP** bắn vào dev server đang chạy.
3. **Gọi CLI** với input fixture, diff stdout với một snapshot đã biết là đúng.
4. **Script headless browser** (Playwright / Puppeteer) điều khiển UI và assert trên DOM/console/network.
5. **Phát lại một trace đã thu.** Lưu một network request / payload / event log thật xuống đĩa; phát lại nó qua đường code đó một cách cô lập.
6. **Harness dùng xong bỏ.** Dựng một tập con tối thiểu của hệ thống (một service, các dependency được mock) chạy đúng đường code dính bug bằng một lần gọi hàm.
7. **Vòng property / fuzz.** Nếu bug là kiểu "thỉnh thoảng ra output sai", chạy 1000 input ngẫu nhiên và tìm kiểu lỗi.
8. **Harness bisect.** Nếu bug xuất hiện giữa hai trạng thái đã biết (commit, dataset, phiên bản), tự động hoá "khởi động ở trạng thái X, kiểm tra, lặp lại" để có thể `git bisect run` nó.
9. **Vòng so sánh chênh lệch.** Chạy cùng một input qua bản cũ và bản mới (hoặc hai cấu hình) rồi diff output.
10. **Script bash HITL.** Phương án cuối. Nếu bắt buộc phải có người bấm, hãy điều khiển _họ_ bằng `scripts/hitl-loop.template.sh` để vòng lặp vẫn có cấu trúc. Output thu được sẽ quay về cho bạn.

Dựng đúng vòng phản hồi là bug đã sửa được 90%.

### Siết chặt vòng lặp

Coi vòng lặp như một sản phẩm. Khi đã có _một_ vòng lặp, **siết** nó lại:

- Làm nó nhanh hơn được không? (Cache phần setup, bỏ qua init không liên quan, thu hẹp phạm vi test.)
- Làm tín hiệu sắc hơn được không? (Assert trên đúng triệu chứng cụ thể, không phải "không crash".)
- Làm nó tất định hơn được không? (Cố định thời gian, seed RNG, cô lập filesystem, đóng băng network.)

Một vòng lặp 30 giây chập chờn chỉ hơn không có vòng lặp chút xíu; một vòng 2 giây tất định mới là chặt, một siêu năng lực khi debug.

### Bug không tất định

Mục tiêu không phải một lần tái hiện sạch sẽ mà là **tỉ lệ tái hiện cao hơn**. Lặp trigger 100 lần, chạy song song, thêm tải, thu hẹp cửa sổ thời gian, chèn sleep. Bug chập chờn 50% thì debug được; 1% thì không, nên cứ nâng tỉ lệ lên cho đến khi debug được.

### Khi bạn thực sự không dựng được vòng lặp

Dừng lại và nói rõ ra. Liệt kê những gì bạn đã thử. Xin người dùng: (a) quyền truy cập vào môi trường nào tái hiện được lỗi, (b) một artifact thu được đã che thông tin nhạy cảm (file HAR, log dump, core dump, bản quay màn hình có timestamp), hoặc (c) cho phép thêm instrument tạm thời trên production. **Không** được đi tiếp sang đặt giả thuyết khi chưa có vòng lặp.

### Tiêu chí hoàn thành: một vòng lặp chặt có thể chuyển đỏ

Giai đoạn 1 xong khi vòng lặp **chặt** và **có khả năng chuyển đỏ**: bạn nêu được **một lệnh** (đường dẫn script, lời gọi test, một lệnh curl) mà bạn **đã chạy ít nhất một lần** (đưa ra lời gọi và output của nó, đã che thông tin nhạy cảm), và lệnh đó:

- [ ] **Có khả năng chuyển đỏ**: nó chạy đúng đường code dính bug và assert **chính xác triệu chứng người dùng báo**, nên nó có thể đỏ với bug này và xanh khi đã sửa. Không phải "chạy không báo lỗi"; nó phải có khả năng _bắt được đúng bug này_.
- [ ] **Tất định**: lần chạy nào cũng cùng kết luận (bug chập chờn: một tỉ lệ tái hiện cao và cố định, như ở trên).
- [ ] **Nhanh**: tính bằng giây, không phải phút.
- [ ] **Agent tự chạy được**: bạn chạy được mà không cần ai trông; chỉ có người trong vòng lặp qua `scripts/hitl-loop.template.sh`.

Nếu bạn bắt gặp mình đang đọc code để dựng giả thuyết trước khi có lệnh này, **dừng lại: nhảy thẳng vào giả thuyết chính là kiểu thất bại mà skill này ngăn chặn.** Không có lệnh có khả năng chuyển đỏ thì không có Giai đoạn 2.

## Giai đoạn 2: Tái hiện + thu nhỏ

Chạy vòng lặp. Nhìn nó chuyển đỏ khi bug xuất hiện.

Xác nhận:

- [ ] Vòng lặp tạo ra đúng kiểu lỗi mà **người dùng** mô tả, không phải một lỗi khác tình cờ nằm gần đó. Sai bug = sửa sai.
- [ ] Lỗi tái hiện được qua nhiều lần chạy (hoặc, với bug không tất định, tái hiện được ở tỉ lệ đủ cao để debug).
- [ ] Bạn đã ghi lại chính xác triệu chứng (thông báo lỗi, output sai, thời gian chậm) để các giai đoạn sau kiểm chứng được bản sửa thực sự xử lý đúng nó.

### Thu nhỏ

Khi đã đỏ, thu nhỏ bản tái hiện về **kịch bản nhỏ nhất mà vẫn đỏ**. Cắt input, bên gọi, cấu hình, dữ liệu và các bước **từng thứ một**, chạy lại vòng lặp sau mỗi lần cắt, và chỉ giữ những gì thực sự gánh lỗi.

Sao phải làm: một bản tái hiện tối thiểu thu hẹp không gian giả thuyết ở Giai đoạn 3 (ít bộ phận chuyển động hơn để nghi ngờ) và trở thành regression test sạch ở Giai đoạn 5.

Xong khi **mọi phần tử còn lại đều gánh lỗi**: bỏ bất kỳ phần tử nào cũng làm vòng lặp chuyển xanh.

Không đi tiếp cho đến khi bạn đã tái hiện **và** thu nhỏ.

## Giai đoạn 3: Đặt giả thuyết

Tạo ra **3–5 giả thuyết có xếp hạng** trước khi kiểm chứng bất kỳ cái nào. Chỉ đặt một giả thuyết thì sẽ bị neo vào ý tưởng nghe hợp lý đầu tiên.

Mỗi giả thuyết phải **có thể bác bỏ được**: nêu ra dự đoán mà nó đưa ra.

> Định dạng: "Nếu <X> là nguyên nhân, thì <thay đổi Y> sẽ làm bug biến mất / <thay đổi Z> sẽ làm nó tệ hơn."

Nếu bạn không nêu được dự đoán, giả thuyết đó chỉ là cảm tính: bỏ đi hoặc mài sắc nó.

**Đưa danh sách đã xếp hạng cho người dùng xem trước khi kiểm chứng.** Họ thường có kiến thức domain giúp xếp hạng lại ngay lập tức ("bọn mình vừa deploy một thay đổi cho #3"), hoặc biết những giả thuyết họ đã loại trừ. Điểm dừng rẻ, tiết kiệm thời gian lớn. Đừng chặn lại chờ nó; nếu người dùng đang AFK thì cứ đi tiếp với thứ hạng của bạn.

## Giai đoạn 4: Gắn instrument

Mỗi đầu dò phải ứng với một dự đoán cụ thể từ Giai đoạn 3. **Mỗi lần chỉ đổi một biến.**

Thứ tự ưu tiên công cụ:

1. **Debugger / soi bằng REPL** nếu môi trường hỗ trợ. Một breakpoint hơn mười dòng log.
2. **Log có mục tiêu** tại các ranh giới phân biệt được các giả thuyết.
3. Không bao giờ "log hết rồi grep".

**Gắn tag cho mọi debug log** bằng một prefix duy nhất, ví dụ `[DEBUG-a4f2]`. Dọn dẹp lúc cuối chỉ còn là một lệnh grep. Log không tag thì sống sót; log có tag thì bị dọn.

**Nhánh hiệu năng.** Với regression về hiệu năng, log thường là công cụ sai. Thay vào đó: thiết lập một số đo baseline (harness đo thời gian, `performance.now()`, profiler, query plan), rồi bisect. Đo trước, sửa sau.

## Giai đoạn 5: Sửa + regression test

Viết regression test **trước khi sửa**, nhưng chỉ khi có một **seam đúng** cho nó.

Seam đúng là seam mà test chạy được **đúng mẫu bug thật** như nó xảy ra tại chỗ gọi. Nếu seam duy nhất có sẵn quá nông (test một bên gọi trong khi bug cần nhiều bên gọi, unit test không tái tạo được chuỗi đã kích hoạt bug), thì regression test ở đó chỉ cho cảm giác an toàn giả.

**Nếu không có seam đúng nào, thì bản thân điều đó là một phát hiện.** Ghi lại. Kiến trúc codebase đang ngăn không cho khoá bug này lại. Đánh dấu điều này cho giai đoạn sau.

Nếu có seam đúng:

1. Biến bản tái hiện đã thu nhỏ thành một test fail tại seam đó.
2. Nhìn nó fail. Nếu bạn ép ra màu đỏ bằng cách sửa code hoặc fixture, `diff` với một bản sao nguyên vẹn để chứng minh thay đổi đó đã thực sự được áp dụng trước khi tin nó.
3. Áp dụng bản sửa.
4. Nhìn nó pass.
5. Chạy lại vòng phản hồi của Giai đoạn 1 với kịch bản gốc (chưa thu nhỏ).

## Giai đoạn 6: Dọn dẹp

Bắt buộc trước khi tuyên bố xong:

- [ ] Bản tái hiện gốc không còn tái hiện được nữa (chạy lại vòng lặp của Giai đoạn 1)
- [ ] Regression test pass (hoặc việc không có seam đã được ghi lại)
- [ ] Mọi instrument `[DEBUG-...]` đã được gỡ (`grep` theo prefix)
- [ ] Các prototype dùng xong bỏ đã bị xoá (hoặc chuyển vào một chỗ debug được đánh dấu rõ ràng)
- [ ] Giả thuyết hoá ra đúng được ghi trong message của commit / PR, để người debug sau còn học được
