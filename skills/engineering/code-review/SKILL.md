---
name: code-review
description: "Review các thay đổi kể từ một mốc cố định (commit, branch, tag, hoặc merge-base) theo hai trục: Standards (code có theo đúng chuẩn viết code đã được ghi lại của repo này không?) và Spec (code có khớp với những gì issue/spec gốc yêu cầu không?). Chạy cả hai bản review trong các subagent song song và báo cáo đặt cạnh nhau. Dùng khi người dùng muốn review một branch, một PR, các thay đổi đang làm dở, hoặc nhờ \"review since X\" / \"review từ X\", \"review code từ commit X\"."
---

Review hai trục trên các thay đổi kể từ một mốc cố định (fixed point) do người dùng cung cấp:

- **Standards**: code có tuân theo chuẩn viết code đã được ghi lại của repo này không?
- **Spec**: code có cài đặt đúng và đủ issue / spec gốc không?

Cả hai trục chạy dưới dạng **subagent song song** để chúng không làm bẩn context của nhau, rồi skill này gom các phát hiện của chúng lại. Khởi chạy mỗi subagent với một context window mới.

Issue tracker lẽ ra đã được cung cấp cho bạn. Nếu chưa, bảo người dùng chạy `/setup-skills`.

## Quy trình

### 1. Chốt mốc cố định

Người dùng nói gì thì đó là mốc cố định (một commit SHA, tên branch, tag, `main`, `HEAD~5`, v.v.). Nếu họ không chỉ định, hỏi họ.

Diff là `git diff --merge-base <fixed-point>` cộng các file untracked (`git ls-files --others --exclude-standard`), nên công việc chưa commit cũng được review. Liệt kê các commit bằng `git log <fixed-point>..HEAD --oneline`.

Trước khi đi tiếp, xác nhận mốc cố định resolve được (`git rev-parse <fixed-point>`) và diff không rỗng. Một ref hỏng hay một diff rỗng phải thất bại ở đây, không phải bên trong hai subagent song song.

### 2. Xác định nguồn spec

Tìm spec gốc, theo thứ tự này:

1. Các tham chiếu issue trong commit message (`#123`, `Closes #45`, GitLab `!67`, v.v.), lấy về theo quy trình trong tài liệu tracker.
2. Một đường dẫn người dùng truyền vào làm tham số.
3. Một file spec dưới `docs/`, `specs/`, hoặc `.scratch/` khớp với tên branch hoặc tính năng.
4. Nếu không tìm thấy gì, hỏi người dùng spec ở đâu. Nếu họ nói không có, subagent **Spec** sẽ bỏ qua và báo "no spec available".

### 3. Xác định các nguồn chuẩn (standards)

Tìm trong repo mọi file ghi lại cách code nên được viết. Khi có `CODING_STANDARDS.md` hoặc `CONTRIBUTING.md`, chúng bắt buộc phải nằm trong danh sách.

Ngoài những gì repo ghi lại, trục Standards luôn mang theo **bộ smell nền (smell baseline)** bên dưới: một bộ code smell (mùi code) cố định của Fowler (_Refactoring_, chương 3) áp dụng ngay cả khi repo không ghi lại gì. Hai quy tắc ràng buộc nó:

- **Repo thắng.** Một chuẩn đã được ghi lại của repo luôn thắng; ở chỗ nó chấp nhận một thứ mà bộ nền sẽ gắn cờ, bỏ smell đó đi.
- **Luôn là nhận định chủ quan.** Mỗi smell là một heuristic có gắn nhãn ("có thể là Feature Envy"), không bao giờ là vi phạm cứng. Như mọi chuẩn khác ở đây, bỏ qua thứ gì tooling đã tự kiểm.

Mỗi smell đọc theo dạng *nó là gì* → *sửa thế nào*; đối chiếu nó với diff:

- **Mysterious Name** (tên bí ẩn): một hàm, biến, hay kiểu mà tên không cho thấy nó làm gì hay chứa gì. → đổi tên; nếu không nghĩ ra được tên nào trung thực, thiết kế đang mù mờ.
- **Duplicated Code** (code lặp): cùng một hình dạng logic xuất hiện ở nhiều hơn một hunk hoặc file trong thay đổi. → tách phần chung ra, gọi nó từ cả hai chỗ.
- **Feature Envy** (thèm tính năng): một method thò vào dữ liệu của object khác nhiều hơn dữ liệu của chính nó. → chuyển method sang chỗ dữ liệu mà nó thèm.
- **Data Clumps** (cụm dữ liệu): cùng vài field hay param cứ đi cùng nhau (một kiểu đang chờ được khai sinh). → gom chúng thành một kiểu, truyền kiểu đó.
- **Primitive Obsession** (ám ảnh kiểu nguyên thuỷ): một primitive hay string đứng thay cho một khái niệm domain xứng đáng có kiểu riêng. → cho khái niệm đó một kiểu nhỏ của riêng nó.
- **Repeated Switches** (switch lặp lại): cùng một chuỗi `switch`/`if` trên cùng một kiểu xuất hiện lại khắp thay đổi. → thay bằng đa hình, hoặc một map mà cả hai chỗ dùng chung.
- **Shotgun Surgery** (phẫu thuật bắn đạn ghém): một thay đổi logic buộc phải sửa rải rác nhiều file trong diff. → gom những gì thay đổi cùng nhau vào một module.
- **Divergent Change** (thay đổi phân kỳ): một file hay module bị sửa vì nhiều lý do không liên quan. → tách ra để mỗi module chỉ thay đổi vì một lý do.
- **Speculative Generality** (tổng quát hoá phỏng đoán): abstraction, tham số, hay hook được thêm cho những nhu cầu mà spec không có. → xoá đi; inline lại cho tới khi có nhu cầu thật.
- **Message Chains** (chuỗi lời gọi): chuỗi điều hướng dài `a.b().c().d()` mà bên gọi không nên phụ thuộc vào. → giấu đường đi đó sau một method trên object đầu tiên.
- **Middle Man** (kẻ trung gian): một class hay hàm hầu như chỉ chuyển tiếp lời gọi đi tiếp. → cắt nó đi, gọi thẳng đích thật.
- **Refused Bequest** (từ chối thừa kế): một subclass hay bên cài đặt bỏ qua hoặc override phần lớn những gì nó thừa kế. → bỏ kế thừa, dùng composition.

### 4. Tạo cả hai subagent song song

Phát cả hai lời gọi subagent cùng lúc, ở foreground, và gom các báo cáo chúng trả về.

**Prompt cho subagent Standards** nên gồm:

- Cả hai lệnh diff và danh sách commit.
- Danh sách các file nguồn chuẩn bạn tìm được ở bước 3, **cộng với bộ smell nền từ bước 3** dán vào đầy đủ (subagent không có cách nào khác để truy cập nó).
- Bản brief: "Báo cáo, theo từng file/hunk khi phù hợp, (a) mọi chỗ diff vi phạm một chuẩn đã được ghi lại: trích dẫn chuẩn đó (file + quy tắc); và (b) mọi smell trong bộ nền mà bạn thấy: gọi tên nó và trích hunk. Phân biệt vi phạm cứng với nhận định chủ quan: vi phạm chuẩn đã ghi lại có thể là vi phạm cứng, nhưng smell trong bộ nền luôn là nhận định chủ quan, và một chuẩn đã ghi lại của repo thắng bộ nền. Bỏ qua thứ gì tooling đã tự kiểm. Dưới 400 từ."

**Prompt cho subagent Spec** nên gồm:

- Cả hai lệnh diff và danh sách commit.
- Đường dẫn hoặc nội dung đã lấy về của spec.
- Bản brief: "Báo cáo: (a) các yêu cầu spec đặt ra mà bị thiếu hoặc làm dở; (b) hành vi trong diff mà không ai yêu cầu (phình phạm vi - scope creep); (c) các yêu cầu trông như đã được cài đặt nhưng phần cài đặt trông sai. Trích dòng spec cho mỗi phát hiện. Dưới 400 từ."

Nếu không có spec, bỏ qua subagent Spec và ghi chú điều này trong báo cáo cuối.

### 5. Gom kết quả

Trình bày hai báo cáo dưới các heading `## Standards` và `## Spec`, giữ nguyên văn hoặc chỉ dọn nhẹ. **Không** gộp hay xếp hạng lại các phát hiện, vì hai trục được cố ý tách riêng (xem _Vì sao hai trục_).

Kết thúc bằng một dòng tóm tắt: tổng số phát hiện của mỗi trục, và vấn đề nặng nhất _trong từng trục_ (nếu có). Đừng chọn ra một người thắng duy nhất giữa các trục: đó chính là kiểu xếp hạng lại mà việc tách trục tồn tại để ngăn chặn.

## Vì sao hai trục

Một thay đổi có thể qua trục này nhưng trượt trục kia:

- Code theo đúng mọi chuẩn nhưng cài đặt sai thứ → **Standards qua, Spec trượt.**
- Code làm đúng y những gì issue yêu cầu nhưng phá vỡ quy ước của dự án → **Spec qua, Standards trượt.**

Báo cáo riêng giúp trục này không che lấp trục kia.
