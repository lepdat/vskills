---
name: to-tickets
description: Chia một kế hoạch, spec hoặc cuộc trò chuyện hiện tại thành một bộ ticket kiểu tracer bullet (đạn vạch đường), mỗi ticket khai báo các cạnh chặn của nó, rồi đăng lên tracker đã cấu hình (cạnh chặn ghi bằng chữ trong mỗi ticket một file nếu dùng file cục bộ, hoặc blocking link gốc nếu dùng tracker thật).
disable-model-invocation: true
---

# To Tickets

Chia một kế hoạch, spec hoặc cuộc trò chuyện thành một bộ **ticket**: các lát cắt dọc kiểu tracer bullet, mỗi ticket khai báo những ticket **chặn** nó.

Issue tracker và bộ tên label triage lẽ ra đã được cung cấp cho bạn. Nếu chưa, bảo người dùng chạy `/setup-skills`.

## Quy trình

### 1. Thu thập ngữ cảnh

Làm việc từ những gì đã có trong ngữ cảnh cuộc trò chuyện. Nếu người dùng truyền một tham chiếu (đường dẫn spec, số issue hoặc URL) làm tham số, lấy nó về và đọc toàn bộ body cùng các comment.

### 2. Khám phá codebase (tuỳ chọn)

Nếu bạn chưa khám phá codebase, hãy làm để hiểu trạng thái hiện tại của code. Tiêu đề và mô tả ticket nên dùng từ vựng trong glossary (bảng thuật ngữ) domain của dự án, và tôn trọng các ADR ở vùng bạn đang động vào.

Tìm cơ hội prefactor code để việc triển khai dễ hơn. "Làm cho thay đổi trở nên dễ, rồi thực hiện thay đổi dễ đó."

### 3. Phác thảo các lát cắt dọc

Chia công việc thành các ticket **tracer bullet** (đạn vạch đường).

<vertical-slice-rules>

- Mỗi lát cắt một đường hẹp nhưng HOÀN CHỈNH xuyên qua mọi tầng (schema, API, UI, test): theo chiều dọc, KHÔNG phải lát ngang của một tầng
- Một lát đã hoàn thành có thể demo hoặc kiểm chứng độc lập
- Mỗi lát được định cỡ vừa một context window mới
- Mọi việc prefactor phải làm trước tiên

</vertical-slice-rules>

Cho mỗi ticket các **cạnh chặn** của nó: những ticket khác phải hoàn thành trước khi nó có thể bắt đầu. Ticket không có gì chặn thì bắt đầu được ngay.

**Refactor diện rộng là ngoại lệ của việc cắt dọc.** Một **refactor diện rộng** là một thay đổi máy móc duy nhất (đổi tên một cột, đổi kiểu một symbol dùng chung) có **bán kính ảnh hưởng** toả ra khắp codebase, nên chỉ một chỗ sửa đã làm vỡ hàng nghìn chỗ gọi cùng lúc và không lát cắt dọc nào có thể land mà vẫn xanh. Đừng ép nó thành một tracer bullet; sắp xếp nó theo kiểu **expand–contract**. Đầu tiên expand: thêm dạng mới bên cạnh dạng cũ để không có gì vỡ. Rồi chuyển các chỗ gọi sang theo từng đợt, cỡ đợt tính theo bán kính ảnh hưởng (theo package, theo thư mục), mỗi đợt là một ticket riêng bị chặn bởi bước expand, giữ CI xanh qua từng đợt vì dạng cũ vẫn còn. Cuối cùng contract: xoá dạng cũ khi không còn chỗ gọi nào, trong một ticket bị chặn bởi mọi đợt migrate. Khi ngay cả từng đợt cũng không giữ xanh được một mình, giữ nguyên trình tự nhưng cho chúng dùng chung một integration branch, tất cả cùng chặn một ticket cuối integrate-và-kiểm-chứng; chỉ ở đó mới cam kết xanh.

### 4. Hỏi người dùng

Trình bày phương án chia đề xuất dưới dạng danh sách đánh số. Với mỗi ticket, hiển thị:

- **Tiêu đề**: tên ngắn, có tính mô tả
- **Bị chặn bởi**: những ticket nào khác (nếu có) phải hoàn thành trước
- **Mang lại gì**: hành vi end-to-end mà ticket này làm cho chạy được

Hỏi người dùng:

- Độ chi tiết có ổn không? (quá thô / quá mịn)
- Các cạnh chặn có đúng không: mỗi ticket có chỉ phụ thuộc vào những ticket thật sự là điều kiện của nó không?
- Có ticket nào nên gộp lại hoặc tách nhỏ thêm không?

Lặp lại cho tới khi người dùng duyệt phương án chia.

### 5. Đăng các ticket lên tracker đã cấu hình

Đăng các ticket đã được duyệt. **Cách đăng** tuỳ vào tracker mà `/setup-skills` đã cấu hình; ticket thì giống nhau, chỉ hình dạng của các cạnh chặn là khác:

- **File cục bộ** → ghi mỗi ticket một file tại `.scratch/<feature-slug>/issues/<NN>-<slug>.md`, đánh số từ `01` theo thứ tự phụ thuộc (ticket chặn đứng trước). Dòng `Blocked by:` của mỗi file liệt kê số/tiêu đề các ticket nó phụ thuộc. Dùng template file theo ticket bên dưới: mỗi ticket một file, không bao giờ gộp thành một file chung.
- **Một issue tracker thật (GitHub, Linear, …)** → đăng mỗi ticket một issue theo thứ tự phụ thuộc (ticket chặn đứng trước) để các cạnh chặn của mỗi ticket tham chiếu được tới định danh thật. Dùng quan hệ chặn gốc của nền tảng nếu có; nếu không, đặt "Blocked by" của mỗi ticket là các issue chặn nó. Nếu nguồn là một issue có sẵn, biến mỗi ticket thành sub-issue của nó (theo thao tác trong tài liệu tracker). Gắn label triage `ready-for-agent` trừ khi được chỉ dẫn khác; các ticket vốn được thiết kế để agent nhận làm được.

Xử lý theo **frontier**: bất kỳ ticket nào mà mọi ticket chặn nó đã xong. Với một chuỗi thuần tuyến tính, nghĩa là từ trên xuống dưới.

KHÔNG đóng hay sửa bất kỳ issue cha nào.

<local-ticket-template>

# <NN>: <Tiêu đề ticket>

**Cần làm gì:** hành vi end-to-end mà ticket này làm cho chạy được, nhìn từ góc độ người dùng, không phải danh sách triển khai theo từng tầng.

**Blocked by:** số/tiêu đề của các ticket là điều kiện của ticket này, hoặc "Không có (bắt đầu được ngay)".

**Status:** ready-for-agent

- [ ] Tiêu chí nghiệm thu 1
- [ ] Tiêu chí nghiệm thu 2

</local-ticket-template>

<issue-template>

## Issue cha (tuỳ chọn)

Tham chiếu tới issue cha trên tracker (nếu nguồn là một issue có sẵn, nếu không thì bỏ section này).

## Cần làm gì

Hành vi end-to-end mà ticket này làm cho chạy được, nhìn từ góc độ người dùng, không phải triển khai theo từng tầng.

## Tiêu chí nghiệm thu

- [ ] Tiêu chí 1
- [ ] Tiêu chí 2

## Blocked by

- Tham chiếu tới từng ticket chặn, hoặc "Không có (bắt đầu được ngay)". Bỏ section này khi các ticket chặn đã được đặt bằng cạnh gốc.

</issue-template>

Ở cả hai dạng, tránh đường dẫn file cụ thể hay đoạn code: chúng lỗi thời rất nhanh. Ngoại lệ: nếu một prototype tạo ra đoạn code mã hoá một quyết định chính xác hơn văn xuôi (state machine, reducer, schema, hình dạng type), chèn nó vào và ghi chú ngắn rằng nó đến từ prototype. Cắt gọn chỉ còn phần giàu quyết định, không phải một bản demo chạy được, chỉ những phần quan trọng.
