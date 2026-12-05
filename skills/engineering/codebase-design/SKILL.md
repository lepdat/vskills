---
name: codebase-design
description: Bộ từ vựng chung để thiết kế deep module. Dùng khi người dùng muốn thiết kế hoặc cải thiện interface của một module, tìm cơ hội làm sâu (deepening), quyết định đặt seam ở đâu, làm code dễ test hơn hoặc dễ cho AI đọc hiểu hơn, hoặc khi một skill khác cần bộ từ vựng deep module.
---

# Codebase Design

Thiết kế **deep module**: nhiều hành vi nằm sau một interface nhỏ, đặt tại một seam sạch, test được qua chính interface đó. Dùng ngôn ngữ và các nguyên tắc này ở bất cứ chỗ nào code đang được thiết kế hoặc tái cấu trúc. Mục tiêu là đòn bẩy (leverage) cho bên gọi (caller), tính cục bộ (locality) cho người bảo trì, và khả năng test cho tất cả.

## Glossary (bảng thuật ngữ)

Dùng đúng các thuật ngữ này: không thay bằng "component," "service," "API," hay "boundary." Ngôn ngữ nhất quán chính là toàn bộ mục đích.

**Module**: bất cứ thứ gì có interface và phần cài đặt (implementation). Cố ý không gắn với quy mô: một hàm, một class, một package, hay một lát cắt xuyên nhiều tầng. _Tránh_: unit, component, service.

**Interface**: mọi thứ bên gọi phải biết để dùng module cho đúng: chữ ký kiểu (type signature), nhưng còn cả bất biến (invariant), ràng buộc về thứ tự, các kiểu lỗi, cấu hình bắt buộc, và đặc tính hiệu năng. _Tránh_: API, signature (quá hẹp, chúng chỉ nói về bề mặt ở cấp kiểu).

**Implementation (phần cài đặt)**: những gì bên trong module, phần thân code của nó. Khác với **Adapter**: một thứ có thể là adapter nhỏ với phần cài đặt lớn (một repo Postgres) hoặc adapter lớn với phần cài đặt nhỏ (một bản fake in-memory). Dùng "adapter" khi chủ đề là seam; còn lại thì dùng "phần cài đặt".

**Depth (độ sâu)**: đòn bẩy tại interface. Lượng hành vi mà bên gọi (hoặc test) có thể khai thác trên mỗi đơn vị interface họ phải học. Một module là **deep** khi có nhiều hành vi nằm sau một interface nhỏ, là **shallow** khi interface phức tạp gần bằng phần cài đặt.

**Seam** _(Michael Feathers)_: một chỗ mà bạn có thể thay đổi hành vi mà không phải sửa ngay tại chỗ đó; là *vị trí* nơi interface của module tồn tại. Đặt seam ở đâu là một quyết định thiết kế riêng, tách biệt với việc đặt gì phía sau nó. _Tránh_: boundary (bị trùng nghĩa với bounded context của DDD).

**Adapter**: một thứ cụ thể thoả mãn một interface tại một seam. Mô tả *vai trò* (nó lấp vào khe nào), không phải bản chất (bên trong có gì).

**Leverage (đòn bẩy)**: thứ bên gọi nhận được từ độ sâu. Nhiều năng lực hơn trên mỗi đơn vị interface họ phải học. Một phần cài đặt trả công lại trên N chỗ gọi (call site) và M test.

**Locality (tính cục bộ)**: thứ người bảo trì nhận được từ độ sâu. Thay đổi, bug, hiểu biết và việc kiểm chứng tập trung về một chỗ thay vì rải khắp các bên gọi. Sửa một lần, chỗ nào cũng hết lỗi.

## Deep vs shallow

**Deep module** = interface nhỏ + nhiều phần cài đặt:

```
┌─────────────────────┐
│   Small Interface   │  ← Few methods, simple params
├─────────────────────┤
│                     │
│  Deep Implementation│  ← Complex logic hidden
│                     │
└─────────────────────┘
```

**Shallow module** = interface lớn + ít phần cài đặt (tránh):

```
┌─────────────────────────────────┐
│       Large Interface           │  ← Many methods, complex params
├─────────────────────────────────┤
│  Thin Implementation            │  ← Just passes through
└─────────────────────────────────┘
```

Khi thiết kế một interface, tự hỏi:

- Có giảm được số method không?
- Có đơn giản hoá được tham số không?
- Có giấu thêm được độ phức tạp vào bên trong không?

## Nguyên tắc

- **Độ sâu là thuộc tính của interface, không phải của phần cài đặt.** Một deep module bên trong có thể được ghép từ những phần nhỏ, mock được, thay thế được; chỉ là chúng không thuộc interface. Một module có thể có **seam nội bộ** (riêng của phần cài đặt, dùng cho test của chính nó) cũng như **seam bên ngoài** tại interface của nó.
- **Phép thử xoá (deletion test).** Hình dung xoá module đi. Nếu độ phức tạp biến mất, nó chỉ là lớp trung chuyển (pass-through). Nếu độ phức tạp xuất hiện lại ở N bên gọi, nó đáng đồng tiền bát gạo.
- **Interface là bề mặt test (test surface).** Bên gọi và test đi qua cùng một seam. Nếu bạn muốn test *vượt qua* interface, có lẽ module đang sai hình dạng.
- **Một adapter nghĩa là seam giả định. Hai adapter nghĩa là seam thật.** Đừng tạo seam trừ khi có thứ thực sự thay đổi qua nó.

## Thiết kế để dễ test

Interface tốt khiến việc test trở nên tự nhiên:

1. **Nhận dependency, đừng tự tạo ra chúng.**

   ```typescript
   // Testable
   function processOrder(order, paymentGateway) {}

   // Hard to test
   function processOrder(order) {
     const gateway = new VnpayGateway();
   }
   ```

2. **Trả về kết quả, đừng tạo side effect.**

   ```typescript
   // Testable
   function calculateDiscount(cart): Discount {}

   // Hard to test
   function applyDiscount(cart): void {
     cart.total -= discount;
   }
   ```

3. **Bề mặt nhỏ.** Ít method hơn = cần ít test hơn. Ít tham số hơn = setup test đơn giản hơn.

## Quan hệ

- Một **Module** có đúng một **Interface** (bề mặt nó trình ra cho bên gọi và test).
- **Độ sâu** là thuộc tính của một **Module**, đo theo **Interface** của nó.
- **Seam** là nơi **Interface** của một **Module** tồn tại.
- Một **Adapter** nằm tại một **Seam** và thoả mãn **Interface**.
- **Độ sâu** sinh ra **Đòn bẩy** cho bên gọi và **Tính cục bộ** cho người bảo trì.

## Các cách hiểu bị loại bỏ

- **Độ sâu là tỉ lệ số dòng phần cài đặt trên số dòng interface** (Ousterhout): cách này thưởng cho việc độn phần cài đặt. Ta dùng độ sâu-như-đòn-bẩy thay thế.
- **"Interface" là từ khoá `interface` của TypeScript hay các method public của một class**: quá hẹp: interface ở đây bao gồm mọi sự thật mà bên gọi phải biết.
- **"Boundary"**: bị trùng nghĩa với bounded context của DDD. Nói **seam** hoặc **interface**.

## Đi sâu hơn

- **Làm sâu một cụm module dựa trên các dependency của nó**, xem [DEEPENING.md](DEEPENING.md): các loại dependency, kỷ luật seam, và cách test thay-thế-chứ-đừng-chồng-lớp.
- **Khám phá các interface thay thế**, xem [DESIGN-IT-TWICE.md](DESIGN-IT-TWICE.md): tạo nhiều subagent song song để thiết kế interface theo vài hướng khác nhau triệt để, rồi so sánh theo độ sâu, tính cục bộ, và vị trí đặt seam.
