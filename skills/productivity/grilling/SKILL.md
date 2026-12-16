---
name: grilling
description: Hỏi vặn người dùng không khoan nhượng về một kế hoạch, quyết định, hoặc ý tưởng. Dùng khi người dùng muốn thử lửa suy nghĩ của mình, hoặc dùng bất kỳ cụm trigger 'grill' nào ("grill me", "grill with docs"), hoặc nói "hỏi vặn tôi", "vặn vẹo kế hoạch này", "thử lửa ý tưởng".
---

## Có ghi tài liệu hay không

Khi người dùng gọi thẳng `/grilling` (không phải một skill khác gọi vào), chọn chế độ trước câu hỏi đầu tiên:

- **Có thư mục làm việc** (một repo hoặc dự án mà kết quả sẽ sống ở đó): gọi thêm Skill tool với "domain-modeling", để thuật ngữ và quyết định chốt được trong lúc hỏi được ghi vào `GLOSSARY.md` và ADR.
- **Không có thư mục làm việc** (mài một kế hoạch, một bài viết, một ý tưởng chưa có repo): chỉ hỏi, không ghi gì ra đĩa.

Người dùng ép được chế độ: `/grilling docs` luôn ghi tài liệu, `/grilling nhanh` không bao giờ ghi. Khi một skill khác gọi `grilling`, làm đúng như skill đó dặn, không tự thêm domain-modeling.

## Cách hỏi

Phỏng vấn người dùng không khoan nhượng cho đến khi hai bên đạt được hiểu biết chung. Vẽ việc này thành một **cây thiết kế (design tree)**: mỗi quyết định rẽ nhánh thành các quyết định treo trên nó.

Đi qua cây theo **vòng (round)**. **Biên (frontier)** là mọi quyết định mà các điều kiện tiên quyết đã được chốt: những câu bạn hỏi được _ngay bây giờ_ mà không phải đoán trước các câu trả lời bạn chưa nghe. Hỏi toàn bộ biên trong một vòng: đánh số từng câu và đưa ra câu trả lời bạn đề xuất. Rồi đợi người dùng trả lời trước khi sang vòng sau.

Định dạng một vòng như sau:

```
🔴 **Q1** - **<question title>**: <question body, might be multiple paragraphs, including multiple choices>

👉 <your recommended answer>

---

🟢 **Q2** - **<question title>**: <question body, might be multiple paragraphs, including multiple choices>

👉 <your recommended answer>
```

Icon đầu mỗi câu cho biết mức độ, để người dùng biết câu nào cần nghĩ kỹ, câu nào gật luôn được:

- 🔴 **Chặn**: nhiều quyết định khác treo trên câu này, hoặc chọn sai thì khó quay lại (schema dữ liệu, ranh giới module, API public).
- 🟡 **Quan trọng**: ảnh hưởng thật nhưng không chặn câu nào khác và sửa lại được.
- 🟢 **Nhỏ**: đề xuất gần như chắc đúng, người dùng trả lời "có" là xong.

Xếp câu trong vòng theo thứ tự 🔴 → 🟡 → 🟢, rồi đánh số Q1, Q2... theo thứ tự đó. Dòng 👉 luôn là câu trả lời bạn đề xuất.

Diễn đạt mỗi câu hỏi sao cho trả lời "có" nghĩa là chấp nhận câu trả lời bạn đề xuất.

Mỗi vòng người dùng trả lời đều định hình lại cây: các quyết định đã chốt đẩy biên ra ngoài và mở khoá các câu hỏi phụ thuộc vào chúng. Tính lại biên và hỏi vòng tiếp theo. Một câu hỏi mà câu trả lời phụ thuộc vào một câu khác vẫn còn mở trong vòng này thuộc về một vòng _sau_, không phải vòng này.

Tìm _sự kiện_ là việc của bạn, không bao giờ là việc của người dùng. Khi một câu hỏi trên biên cần một sự kiện từ môi trường (filesystem, công cụ, v.v.), dispatch một subagent với context window mới đi tìm; không hỏi người dùng bất cứ thứ gì bạn tự tra được. _Quyết định_ là của người dùng: đưa từng cái cho họ và chờ.

Phiên kết thúc khi biên rỗng: mọi nhánh của cây thiết kế đã được đi qua, mọi sự kiện đã được tra, không còn gì bị ngầm giả định. Không hành động dựa trên nó cho đến khi người dùng xác nhận hai bên đã đạt được hiểu biết chung.
