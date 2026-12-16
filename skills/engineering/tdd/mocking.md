# Khi nào nên mock

Chỉ mock ở **ranh giới hệ thống**:

- API bên ngoài (thanh toán, email, v.v.)
- Database (đôi khi - ưu tiên DB dành cho test)
- Thời gian/ngẫu nhiên
- File system (đôi khi)

Đừng mock:

- Class/module của chính bạn
- Collaborator nội bộ
- Bất cứ thứ gì bạn kiểm soát

## Thiết kế để dễ mock

Ở ranh giới hệ thống, thiết kế interface sao cho dễ mock:

**1. Dùng dependency injection**

Truyền dependency bên ngoài vào thay vì tạo chúng bên trong:

```typescript
// Easy to mock
function processPayment(order, paymentClient) {
  return paymentClient.charge(order.total);
}

// Hard to mock
function processPayment(order) {
  const client = new VnpayClient(process.env.VNPAY_HASH_SECRET);
  return client.charge(order.total);
}
```

**2. Ưu tiên interface kiểu SDK hơn fetcher chung chung**

Tạo hàm riêng cho từng thao tác bên ngoài thay vì một hàm chung có logic điều kiện:

```typescript
// GOOD: Each function is independently mockable
const api = {
  getUser: (id) => fetch(`/users/${id}`),
  getOrders: (userId) => fetch(`/users/${userId}/orders`),
  createOrder: (data) => fetch('/orders', { method: 'POST', body: data }),
};

// BAD: Mocking requires conditional logic inside the mock
const api = {
  fetch: (endpoint, options) => fetch(endpoint, options),
};
```

Cách làm kiểu SDK nghĩa là:
- Mỗi mock trả về đúng một hình dạng cụ thể
- Không có logic điều kiện trong phần setup test
- Dễ thấy một test chạm tới những endpoint nào
- Type safety theo từng endpoint
