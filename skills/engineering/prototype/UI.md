# Prototype UI

Tạo **vài biến thể (variant) UI khác biệt triệt để** trên một route duy nhất, chuyển qua lại từ một thanh nổi ở đáy màn hình. Người dùng lật qua các biến thể trong trình duyệt, chọn một cái (hoặc nhặt mỗi cái một ít), rồi vứt phần còn lại.

Nếu câu hỏi là về logic/state chứ không phải về thứ gì đó trông thế nào, đây là nhánh sai. Dùng [LOGIC.md](LOGIC.md).

## Khi nào đây là hình dạng đúng

- "Trang này nên trông thế nào?"
- "Tôi muốn xem vài phương án cho dashboard này trước khi chốt."
- "Thử một layout khác cho màn hình settings."
- Bất cứ lúc nào người dùng sẽ phải mất cả ngày để chọn giữa ba bản mockup mơ hồ trong đầu.

## Hai dạng con (sub-shape): rất nên ưu tiên dạng con A

Một prototype UI dễ đánh giá hơn nhiều khi nó **nằm sát cạnh phần còn lại của app**: header thật, sidebar thật, dữ liệu thật, mật độ thật. Một route dùng xong bỏ đứng riêng là chân không: biến thể nào đứng một mình cũng trông ổn. Mặc định dùng dạng con A bất cứ khi nào có một trang hiện có hợp lý để chứa các biến thể. Chỉ dùng dạng con B nếu prototype thực sự không có chỗ nào gần đó để ở.

### Sub-shape A (dạng con A): chỉnh một trang hiện có (ưu tiên)

Route đã tồn tại. Các biến thể được render **trên cùng route đó**, chọn bằng search param `?variant=` trên URL. Việc lấy dữ liệu, param, và auth hiện có giữ nguyên hết. Chỉ phần render là thay đổi. Đây là mặc định; chọn nó trừ khi có lý do cụ thể để không chọn.

Nếu prototype là cho một thứ chưa có trang nhưng *sẽ tự nhiên nằm trong một trang* (một section mới của dashboard, một card mới trên màn hình settings, một bước mới trong một luồng hiện có), thì vẫn là dạng con A. Gắn các biến thể vào bên trong trang chủ.

### Sub-shape B (dạng con B): một trang mới (phương án cuối cùng)

Chỉ dùng khi thứ đang làm prototype thực sự không có trang hiện có nào để nằm trong (ví dụ một bề mặt cấp cao nhất hoàn toàn mới, hoặc một luồng không thể nhúng vào đâu cho hợp lý).

Tạo một **route dùng xong bỏ** theo quy ước routing mà dự án đang dùng. Đừng chế ra cấu trúc cấp cao nhất mới. Đặt tên sao cho rõ ràng là prototype (ví dụ có chữ `prototype` trong path hoặc tên file). Cùng mẫu `?variant=`.

Trước khi chốt dạng con B, kiểm tra lại: thật sự không có trang hiện có nào để nhúng nó vào sao? Một route trống giấu đi các vấn đề thiết kế mà một route có đầy đủ nội dung sẽ phơi ra.

Ở cả hai dạng con, thanh nổi ở đáy là giống hệt nhau.

## Quy trình

### 1. Nêu câu hỏi và chọn N

Mặc định là **3 biến thể**. Nhiều hơn 5 thì không còn khác biệt triệt để mà bắt đầu thành nhiễu, nên dừng ở đó.

Viết kế hoạch trong một dòng, ở chỗ đặt prototype hoặc trong comment đầu file:

> "Ba biến thể của trang settings, chuyển qua lại bằng `?variant=`, trên route `/settings` hiện có."

Cách này dùng được dù người dùng có ở đây để phản biện hay không.

### 2. Tạo các biến thể khác biệt triệt để

Phác từng biến thể. Giữ mỗi cái bám theo:

- Mục đích của trang và dữ liệu nó có quyền truy cập.
- Thư viện component / hệ thống styling của dự án (TailwindCSS, shadcn, MUI, CSS thuần, gì cũng được).
- Một tên component export rõ ràng, ví dụ `VariantA`, `VariantB`, `VariantC`.

Các biến thể phải **khác nhau về cấu trúc**: layout khác, phân cấp thông tin khác, affordance chính khác, chứ không chỉ khác màu. Ba lưới card chỉnh nhẹ không phải là prototype UI, đó là giấy dán tường. Nếu hai bản phác ra quá giống nhau, làm lại một cái với chỉ dẫn rõ ràng "không dùng lưới card".

### 3. Nối chúng lại

Tạo một component switcher duy nhất trên route:

```tsx
// pseudo-code, adapt to the project's framework
const variant = searchParams.get('variant') ?? 'A';
return (
  <>
    {variant === 'A' && <VariantA {...data} />}
    {variant === 'B' && <VariantB {...data} />}
    {variant === 'C' && <VariantC {...data} />}
    <PrototypeSwitcher variants={['A','B','C']} current={variant} />
  </>
);
```

Với dạng con A (trang hiện có): giữ toàn bộ phần lấy dữ liệu hiện có ở phía trên switcher; chỉ cây con được render là thay đổi theo từng biến thể.

Với dạng con B (trang mới): route dùng xong bỏ dưới `/prototype/<name>` gắn cùng switcher đó.

### 4. Dựng switcher nổi

Một thanh nhỏ, vị trí cố định ở giữa đáy màn hình, gồm ba phần:

- **Mũi tên trái**: chuyển vòng về biến thể trước (quay vòng khi hết).
- **Nhãn biến thể**: hiện key của biến thể hiện tại và, nếu biến thể có export tên, hiện cả tên đó. Ví dụ `B (Sidebar layout)`.
- **Mũi tên phải**: chuyển vòng tới trước (quay vòng khi hết).

Hành vi:

- Bấm mũi tên sẽ cập nhật search param trên URL (dùng router của framework, ví dụ `router.replace` trên Next, `navigate` trên React Router, v.v.) để biến thể có thể chia sẻ được và giữ nguyên khi reload.
- Bàn phím: phím mũi tên `←` và `→` cũng chuyển vòng được. Đừng chặn phím mũi tên khi một `<input>`, `<textarea>`, hoặc `[contenteditable]` đang được focus.
- Khác biệt rõ về mặt thị giác so với trang (ví dụ dạng viên thuốc tương phản cao, bóng đổ nhẹ) để rõ ràng nó không thuộc thiết kế đang được đánh giá.
- Ẩn trong bản build production: chặn bằng `process.env.NODE_ENV !== 'production'` hoặc một kiểm tra tương đương, để một lần lỡ merge prototype không thể đưa thanh này tới tay người dùng.

Đặt switcher trong một component dùng chung duy nhất để cả hai dạng con đều tái sử dụng được. Đặt nó ở bất cứ đâu UI dùng chung nằm trong dự án.

### 5. Bàn giao

Đưa ra URL (và các key `?variant=`). Người dùng sẽ lật qua lúc nào rảnh. Phản hồi thú vị thường là **"Tôi muốn header của B với sidebar của C"**, đó mới là thiết kế thực sự họ muốn.

### 6. Lưu lại câu trả lời và dọn dẹp

Khi đã có biến thể thắng, lưu lại câu trả lời (biến thể nào và vì sao), rồi lưu prototype theo cách [SKILL](SKILL.md) mô tả. Đưa biến thể thắng vào code thật và chuyển phần còn lại sang branch dùng xong bỏ, không đưa vào main:

- **Dạng con A**: đưa biến thể thắng vào trang hiện có; bỏ các biến thể thua và switcher khỏi main.
- **Dạng con B**: nâng biến thể thắng thành một route thật; bỏ route dùng xong bỏ và switcher khỏi main.

Toàn bộ các biến thể là nguồn sơ cấp, nên chúng nằm trên branch dùng xong bỏ, không vào thùng rác, vì các component biến thể và switcher để lại trên branch main sẽ mục rất nhanh và làm rối người đọc tiếp theo.

## Anti-pattern

- **Biến thể chỉ khác nhau về màu hoặc câu chữ.** Đó là chỉnh sửa nhỏ, không phải prototype. Biến thể thật bất đồng về cấu trúc.
- **Dùng chung quá nhiều code giữa các biến thể.** Một `<Header>` dùng chung thì được; một `<Layout>` dùng chung thì phá hỏng mục đích. Mỗi biến thể phải được tự do vứt bỏ layout.
- **Nối biến thể vào các mutation thật.** Prototype chỉ đọc thì ổn. Nếu một biến thể cần ghi dữ liệu, trỏ nó vào một stub: câu hỏi là "cái này nên trông thế nào", không phải "backend có chạy không".
- **Đưa thẳng prototype lên production.** Code biến thể được viết dưới ràng buộc của prototype (không test, xử lý lỗi tối thiểu). Viết lại cho đàng hoàng khi đưa nó vào.
