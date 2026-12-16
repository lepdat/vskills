---
name: to-questionnaire
description: Biến một quyết định bạn không tự trả lời trọn vẹn được thành bảng câu hỏi để người khác điền.
disable-model-invocation: true
---

Biến một thứ người dùng không tự trả lời được thành một **bảng câu hỏi (questionnaire)**: một tài liệu Markdown họ đưa cho một người để điền bất đồng bộ (async), hoặc cùng điền trong một buổi họp. Người nhận nắm kiến thức mà người dùng thiếu; bảng câu hỏi rút kiến thức đó ra khỏi họ.

**Hỏi vặn về việc gửi, không phải về chủ đề.** Chỉ phỏng vấn người dùng về _việc gửi_, thứ họ luôn trả lời được: gửi cho ai, và họ cần nhận lại gì. Các câu hỏi trong tài liệu sau đó nhắm vào **khoảng trống (gap)** giữa những gì người nhận biết và những gì người dùng cần.


1. **Gửi cho ai?** Hỏi, trong một lượt trao đổi, vai trò, chuyên môn của người nhận, và quan hệ của họ với người dùng. Điều này quyết định giọng điệu của bảng câu hỏi và lượng ngữ cảnh nó phải mang. Xong khi bạn biết người nhận là ai và họ biết điều gì mà người dùng không biết.

2. **Bạn cần nhận lại gì?** Hỏi, trong một lượt trao đổi, những quyết định hay sự kiện cụ thể người dùng không tự giải quyết được và cần từ người này. Xong khi bạn có một danh sách cụ thể những gì người dùng phải làm được hoặc quyết định được sau khi nhận lại.

3. **Viết bảng câu hỏi.** Soạn các câu hỏi nhắm vào khoảng trống từ bước 1–2, theo Cấu trúc tài liệu bên dưới. Ghi ra `to-questionnaire-<slug>.md` trong thư mục hiện tại (slug lấy từ chủ đề) và báo lại đường dẫn. Xong khi file tồn tại và mọi mục người dùng nêu ở bước 2 đều được một câu hỏi bao phủ.

## Cấu trúc tài liệu

Đóng khung tài liệu như một **bảng câu hỏi khám phá (discovery questionnaire)**: người dùng thiếu ngữ cảnh, người nhận nắm nó. Xếp câu hỏi quan trọng nhất lên trước, vì async nghĩa là bạn có thể chỉ có một lượt, và gom chúng dưới các tiêu đề `##` theo chủ đề khi có nhiều hơn một nắm câu. Viết theo template bên dưới.

<questionnaire-template>

# <Questionnaire title>

**Mục đích:** vì sao bảng câu hỏi này tồn tại và quyết định nào phụ thuộc vào nó.

**Từ:** <the user>, **Gửi:** <the recipient>, **Câu trả lời của bạn sẽ được dùng thế nào:** <where they go>

## Bối cảnh

Một đoạn văn định hướng cho người nhận vốn không ở trong đầu người dùng. Đủ để trả lời tốt, không phải cả trang.

## Cách trả lời

Hạn chót và công sức ước chừng. Câu trả lời một phần và "Tôi không biết" đều hữu ích: đánh dấu chỗ nào bạn không chắc thay vì bỏ qua.

## <Theme heading>

Một mục `##` cho mỗi chủ đề. Dưới mỗi mục là các câu hỏi của nó, quan trọng nhất lên trước. Mỗi câu hỏi là một ý, không bao giờ ghép, có chỗ trống để trả lời ngay bên dưới, và một dòng _vì sao điều này quan trọng_ chỉ khi câu hỏi có thể bị hiểu sai hoặc dễ nhận câu trả lời cho có.

<question-example>
### Hệ thống dự kiến phải chịu tải bao nhiêu lúc ra mắt?

_Vì sao điều này quan trọng: nó quyết định ta chuẩn bị hạ tầng cho lưu lượng đột biến ngay bây giờ hay để sau._

>
</question-example>

## Còn gì nữa không?

Một mục gom-tất-cả để kết: có điều gì chúng tôi chưa hỏi mà chúng tôi nên biết không?

</questionnaire-template>
