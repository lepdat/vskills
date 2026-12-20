---
name: to-spec
description: "Biến cuộc trò chuyện hiện tại thành một spec và đăng lên issue tracker của dự án: không phỏng vấn, chỉ tổng hợp những gì đã bàn."
disable-model-invocation: true
---

Skill này lấy context của cuộc trò chuyện hiện tại và hiểu biết về codebase để tạo ra một spec. KHÔNG phỏng vấn người dùng; chỉ tổng hợp những gì bạn đã biết.

Issue tracker và bộ từ vựng label triage lẽ ra đã được cung cấp cho bạn. Nếu chưa, bảo người dùng chạy `/setup-skills`.

## Quy trình

1. Khám phá repo để hiểu trạng thái hiện tại của codebase, nếu bạn chưa làm. Dùng từ vựng trong glossary domain của dự án xuyên suốt spec, và tôn trọng mọi ADR trong khu vực bạn đụng tới.

2. Phác ra các seam mà bạn sẽ dùng để test tính năng. Ưu tiên seam có sẵn hơn seam mới. Dùng seam cao nhất có thể. Nếu cần seam mới, đề xuất chúng ở điểm cao nhất bạn có thể. Càng ít seam trên toàn codebase càng tốt - con số lý tưởng là một.

Kiểm tra với người dùng xem các seam này có khớp với kỳ vọng của họ không.

3. Viết spec theo mẫu bên dưới, rồi đăng lên issue tracker của dự án. Gắn label triage `ready-for-agent` - không cần triage thêm.

<spec-template>

## Phát biểu vấn đề

Vấn đề người dùng đang gặp, từ góc nhìn của người dùng.

## Giải pháp

Giải pháp cho vấn đề, từ góc nhìn của người dùng.

## Các user story

Một danh sách user story DÀI, có đánh số. Mỗi user story phải theo định dạng:

1. Là một <actor>, tôi muốn có <feature>, để <benefit>

<user-story-example>
1. Là một người dùng ví MoMo, tôi muốn xem số dư ví và các tài khoản ngân hàng đã liên kết, để tôi có thể ra quyết định chi tiêu sáng suốt hơn
</user-story-example>

Danh sách user story này phải cực kỳ đầy đủ và bao quát mọi khía cạnh của tính năng.

## Quyết định cài đặt

Danh sách các quyết định cài đặt đã được đưa ra. Có thể bao gồm:

- Các module sẽ được build/sửa đổi
- Các interface của những module đó sẽ bị sửa đổi
- Các làm rõ kỹ thuật từ developer
- Quyết định kiến trúc
- Thay đổi schema
- Hợp đồng API
- Các tương tác cụ thể

KHÔNG đưa vào đường dẫn file hay đoạn code cụ thể. Chúng có thể lỗi thời rất nhanh.

Ngoại lệ: nếu một prototype đã tạo ra một đoạn code thể hiện một quyết định chính xác hơn văn xuôi (state machine, reducer, schema, hình dạng kiểu), chèn nó ngay trong quyết định liên quan và ghi chú ngắn rằng nó đến từ một prototype. Cắt gọn còn những phần chứa nhiều quyết định, không phải một demo chạy được, chỉ những phần quan trọng.

## Quyết định về test

Danh sách các quyết định về test đã được đưa ra. Bao gồm:

- Mô tả thế nào là một test tốt (chỉ test hành vi bên ngoài, không test chi tiết cài đặt)
- Những module nào sẽ được test
- Tiền lệ cho các test (tức là các loại test tương tự đã có trong codebase)

## Ngoài phạm vi

Mô tả những thứ nằm ngoài phạm vi của spec này.

## Ghi chú thêm

Mọi ghi chú thêm về tính năng.

</spec-template>
