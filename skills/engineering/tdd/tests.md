# Test tốt và test tồi

## Test tốt

**Kiểu integration**: Test qua interface thật, không qua mock của các phần nội bộ.

```typescript
// GOOD: Tests observable behavior
test("người dùng thanh toán được bằng MoMo khi giỏ hợp lệ", async () => {
  const cart = createCart();
  cart.add(product);
  const result = await placeOrder(cart, "momo");
  expect(result.status).toBe("confirmed");
});
```

Đặc điểm:

- Test hành vi mà người dùng/bên gọi quan tâm
- Chỉ dùng API công khai
- Sống sót qua refactor nội bộ
- Mô tả CÁI GÌ, không phải NHƯ THẾ NÀO
- Mỗi test một assertion logic

## Test tồi

**Test chi tiết cài đặt**: Dính chặt vào cấu trúc nội bộ.

```typescript
// BAD: Tests implementation details
test("placeOrder gọi paymentService.process", async () => {
  const mockPayment = jest.mock(paymentService);
  await placeOrder(cart, "momo");
  expect(mockPayment.process).toHaveBeenCalledWith(cart.total);
});
```

Dấu hiệu đáng ngờ:

- Mock collaborator nội bộ
- Test method private
- Assert trên số lần gọi/thứ tự gọi
- Test vỡ khi refactor dù hành vi không đổi
- Tên test mô tả NHƯ THẾ NÀO chứ không phải CÁI GÌ
- Kiểm chứng bằng đường bên ngoài thay vì qua interface

```typescript
// BAD: Bypasses interface to verify
test("createUser saves to database", async () => {
  await createUser({ name: "Nguyễn Minh Anh" });
  const row = await db.query("SELECT * FROM users WHERE name = ?", ["Nguyễn Minh Anh"]);
  expect(row).toBeDefined();
});

// GOOD: Verifies through interface
test("createUser makes user retrievable", async () => {
  const user = await createUser({ name: "Nguyễn Minh Anh" });
  const retrieved = await getUser(user.id);
  expect(retrieved.name).toBe("Nguyễn Minh Anh");
});
```

**Test lặp lại chính nó (tautological)**: Giá trị kỳ vọng nhắc lại phần cài đặt, nên test pass theo cấu trúc.

```typescript
// BAD: Expected value is recomputed the way the code computes it
test("calculateTotal cộng tiền các món trong đơn", () => {
  const items = [{ price: 150000 }, { price: 45000 }];
  const expected = items.reduce((sum, i) => sum + i.price, 0);
  expect(calculateTotal(items)).toBe(expected);
});

// GOOD: Expected value is an independent, known literal
test("calculateTotal cộng tiền các món trong đơn", () => {
  expect(calculateTotal([{ price: 150000 }, { price: 45000 }])).toBe(195000);
});
```
