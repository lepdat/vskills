---
name: setup-pre-commit
description: Cài pre-commit hook của Husky với lint-staged (Prettier), kiểm tra type và test trong repo hiện tại. Dùng khi người dùng muốn thêm pre-commit hook, cài Husky, cấu hình lint-staged, hoặc thêm format/typecheck/test lúc commit, hoặc nói "cài pre-commit", "chạy lint trước khi commit".
---

# Cài pre-commit hook

## Skill này cài những gì

- Pre-commit hook của **Husky**
- **lint-staged** chạy Prettier trên mọi file đã stage
- Cấu hình **Prettier** (nếu chưa có)
- Các script **typecheck** và **test** trong pre-commit hook

## Các bước

### 1. Ghi lại trạng thái git và phát hiện package manager

Trước khi động vào bất cứ gì, chạy `git status` và ghi lại những thay đổi đã có sẵn: bước 7 và 8 cần tới nó.

Kiểm tra `package-lock.json` (npm), `pnpm-lock.yaml` (pnpm), `yarn.lock` (yarn), `bun.lockb` (bun). Dùng cái nào đang có. Mặc định là npm nếu không rõ.

### 2. Cài dependency

Cài dưới dạng devDependencies:

```
husky lint-staged prettier
```

### 3. Khởi tạo Husky

```bash
npx husky init
```

Lệnh này tạo thư mục `.husky/` và thêm `prepare: "husky"` vào package.json.

### 4. Tạo `.husky/pre-commit`

Ghi file này (không cần shebang với Husky v9+):

```
npx lint-staged
npm run typecheck
npm run test
```

**Điều chỉnh**: Thay `npm` bằng package manager đã phát hiện. Nếu repo không có script `typecheck` hoặc `test` trong package.json, bỏ các dòng đó và báo cho người dùng.

### 5. Tạo `.lintstagedrc`

```json
{
  "*": "prettier --ignore-unknown --write"
}
```

### 6. Tạo `.prettierrc` (nếu chưa có)

Chỉ tạo nếu chưa có cấu hình Prettier nào. Dùng các giá trị mặc định sau:

```json
{
  "useTabs": false,
  "tabWidth": 2,
  "printWidth": 80,
  "singleQuote": false,
  "trailingComma": "es5",
  "semi": true,
  "arrowParens": "always"
}
```

### 7. Kiểm chứng

- [ ] `.husky/pre-commit` tồn tại và có quyền thực thi
- [ ] `.lintstagedrc` tồn tại
- [ ] Script `prepare` trong package.json là `"husky"`
- [ ] Cấu hình `prettier` tồn tại
- [ ] Chạy `npx lint-staged` để kiểm chứng nó chạy được (bỏ qua nếu bước 1 cho thấy đã có thay đổi được stage: lệnh này sẽ format lại và stage luôn code của người dùng)

### 8. Commit

Chỉ commit những file skill này đã tạo hoặc sửa: `git add` đích danh từng file (gồm `package.json` và lockfile), không bao giờ `git add .`, `git add -A` hay `git commit -a`.

So với `git status` đã ghi lại ở bước 1. Nếu lúc đó đã có thay đổi được stage, hoặc một file skill này sửa vốn đã có thay đổi dở của người dùng, đừng commit: liệt kê các file skill đã động vào và để người dùng quyết định.

Commit với message: `Add pre-commit hooks (husky + lint-staged + prettier)`

Việc này sẽ chạy qua chính các pre-commit hook mới: một smoke test tốt để biết mọi thứ hoạt động.

## Ghi chú

- Husky v9+ không cần shebang trong file hook
- `prettier --ignore-unknown` bỏ qua các file Prettier không parse được (ảnh, v.v.)
- Pre-commit chạy lint-staged trước (nhanh, chỉ file đã stage), rồi mới typecheck và test toàn bộ
