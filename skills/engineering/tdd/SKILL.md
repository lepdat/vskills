---
name: tdd
description: Phát triển hướng test (test-driven development). Dùng khi người dùng muốn xây tính năng hoặc sửa bug theo kiểu viết test trước, nhắc tới "red-green-refactor" hoặc "TDD", "viết test trước", hoặc muốn integration test.
---

# Test-Driven Development

TDD là vòng lặp red → green. Skill này là tài liệu tham chiếu để vòng lặp đó sinh ra những test đáng giữ: test tốt là gì, test đặt ở đâu, các anti-pattern, và luật của vòng lặp. Mọi section đều áp dụng ở mọi chu kỳ: tra chúng trước và trong vòng lặp, không phải sau.

Khi khám phá codebase, đọc `GLOSSARY.md` (nếu có) để tên test và từ vựng của interface khớp với ngôn ngữ domain của dự án, và tôn trọng các ADR trong vùng bạn đang động vào.

## Test tốt là gì

Test kiểm chứng hành vi qua interface công khai, không qua chi tiết cài đặt. Code có thể thay đổi hoàn toàn; test thì không nên đổi. Một test tốt đọc như một bản đặc tả: "người dùng thanh toán được bằng MoMo khi giỏ hợp lệ" cho bạn biết chính xác năng lực nào tồn tại, và nó sống sót qua refactor vì nó không quan tâm cấu trúc bên trong.

Xem [tests.md](tests.md) để có ví dụ và [mocking.md](mocking.md) để có hướng dẫn về mock.

## Seam: test đặt ở đâu

**Seam** là ranh giới công khai mà bạn test tại đó: interface nơi bạn quan sát hành vi mà không thò tay vào bên trong. Test nằm ở seam, không bao giờ nhắm vào phần bên trong.

**Chỉ test ở các seam đã thống nhất trước.** Trước khi viết bất kỳ test nào, ghi ra các seam sẽ test và xác nhận với người dùng. Không viết test nào ở seam chưa được xác nhận. Bạn không thể test mọi thứ, nên thống nhất seam từ đầu là cách để công sức test rơi vào các đường đi quan trọng và logic phức tạp thay vì mọi edge case.

Hỏi: "Interface công khai là gì, và ta nên test những seam nào?" Với mỗi seam đề xuất, ghi chú một dòng về việc nó bắt được gì và bỏ sót gì.

Khi chính hình dạng của interface đó còn đang bàn (module sâu tới đâu, seam thuộc về chỗ nào, interface nên phơi ra những gì), gọi Skill tool với "codebase-design" để lấy bộ từ vựng. Đó là nguồn dùng chung cho các thuật ngữ module, interface, depth, seam, adapter, leverage và locality, và nó là tài liệu để tra cứu, không phải một phiên để chạy.

## Anti-pattern

- **Dính chặt vào cài đặt**: mock các collaborator nội bộ, test method private, hoặc kiểm chứng qua kênh phụ (query database thay vì dùng interface). Dấu hiệu: test vỡ khi bạn refactor dù hành vi không đổi.
- **Lặp lại chính nó (tautological)**: assertion tính lại giá trị kỳ vọng theo đúng cách code tính (`expect(add(a, b)).toBe(a + b)`, một snapshot tự dựng tay theo cùng cách, một hằng số được assert bằng chính nó), nên nó pass theo cấu trúc và không bao giờ có thể bất đồng với code. Giá trị kỳ vọng phải đến từ một nguồn sự thật độc lập: một literal đã biết là đúng, một ví dụ đã tính tay, bản spec.
- **Mock lệch thực tế (mock drift)**: một mock ở boundary trả về, ném ra hoặc ghi ra thứ mà dependency thật không bao giờ làm, nên test pass trên một hành vi không tồn tại. Hành vi của mock cũng phải lấy từ một nguồn sự thật độc lập: một response đã ghi lại thật, tài liệu hoặc type của dependency, một contract test.
- **Cắt lát ngang**: viết hết test trước, rồi mới viết hết phần cài đặt. Test viết hàng loạt kiểm chứng hành vi _tưởng tượng_: bạn test _hình dạng_ của mọi thứ thay vì hành vi người dùng thấy được, test trở nên trơ với thay đổi thật, và bạn chốt cấu trúc test trước khi hiểu phần cài đặt. Thay vào đó, làm theo **lát cắt dọc**: một test → một phần cài đặt → lặp lại, mỗi test là một **tracer bullet** (đạn vạch đường) phản hồi lại những gì chu kỳ trước đã dạy bạn.

## Luật của vòng lặp

- **Red trước green.** Viết test fail trước, rồi chỉ viết vừa đủ code để nó pass. Đừng đón đầu các test tương lai hay thêm tính năng phỏng đoán.
- **Mỗi lần một lát.** Mỗi chu kỳ: một seam, một test, một phần cài đặt tối thiểu.
- **Refactor không thuộc vòng lặp.** Nó thuộc về giai đoạn review (xem skill `code-review`), không thuộc chu kỳ cài đặt red → green.
