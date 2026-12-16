# Cơ chế của skill

Nhánh riêng cho skill của [`writing-for-agents`](SKILL.md): những gì thay đổi khi tài liệu là một skill (frontmatter, lựa chọn cách gọi, và router skill). Mọi thứ khác về cách viết nó nằm ở phần tham chiếu chung trong `SKILL.md`.

## Cách gọi

Hai lựa chọn, đánh đổi giữa hai loại tải:

- Skill **model-invoked** (model tự gọi) giữ một `description`, nên agent có thể tự kích hoạt nó, và các skill khác với tới được. Bạn vẫn gõ tên nó được: model-invocation luôn _bao gồm_ khả năng người dùng gọi; description chỉ thêm khả năng agent khám phá, không bao giờ lấy mất khả năng của con người. Description là con trỏ ngữ cảnh cấp cao nhất của skill, bị buộc luôn nạp mọi lúc: tải ngữ cảnh thường trực để đổi lấy khả năng được khám phá. Một skill model-invoked mà nội dung toàn là tham chiếu cũng là một chỗ để chứa tham chiếu dùng chung: skill khác có thể gọi nó, nên tham chiếu mà nhiều skill cần sống ở một chỗ. Cơ chế: bỏ `disable-model-invocation`, và viết description hướng tới model mang các nhánh trigger (các quy tắc viết con trỏ trong `SKILL.md` áp dụng đầy đủ).
- Skill **user-invoked** (người dùng gọi) gỡ description khỏi tầm với của agent: chỉ con người gõ tên nó mới gọi được, và không skill nào khác gọi được. Không tốn tải ngữ cảnh, nhưng tiêu tải nhận thức: bạn là bảng mục lục phải nhớ nó tồn tại. Cơ chế: đặt `disable-model-invocation: true`; `description` trở thành thứ hướng tới con người: một dòng tóm tắt, bỏ danh sách trigger.

Chỉ chọn model-invocation khi agent phải tự với tới skill, hoặc một skill khác phải với tới. Nếu nó chỉ bao giờ được kích hoạt bằng tay, làm nó user-invoked và không trả tải ngữ cảnh.

Tham chiếu dùng chung mà hai skill user-invoked đều cần không thể sống trong cái nào: không có description, cái này không kích hoạt được cái kia. Đẩy nó ra một file thường nằm ngoài hệ thống skill: tham chiếu bên ngoài mà skill nào cũng trỏ tới được.

## Tách theo cách gọi

Đường cắt theo cách gọi khi tách (đường cắt theo trình tự nằm trong `SKILL.md`): tách ra một skill model-invoked khi bạn có một từ dẫn dắt riêng biệt cần tự mình kích hoạt nó (một từ trigger bạn thật sự dùng trong prompt), hoặc một skill khác phải với tới nó. Bạn trả tải ngữ cảnh cho description mới luôn được nạp, nên khả năng với tới độc lập đó phải đáng giá.

## Router skill

Khi số skill user-invoked nhiều quá mức bạn nhớ nổi, đống tải nhận thức chồng chất đó được chữa bằng một **router skill**: một skill user-invoked gọi tên các skill kia và khi nào nên với tới từng cái, để con người chỉ phải nhớ một skill thay vì nhiều. Nó chỉ gợi ý được, không bao giờ kích hoạt được chúng: skill user-invoked không có description, nên ngoài con người ra chẳng gì với tới được chúng.
