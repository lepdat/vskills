# Đóng góp cho vskills

## Sửa nội dung skill

- Mỗi skill nằm ở `skills/<nhóm>/<tên>/SKILL.md`. Sửa thẳng file đó.
- Dịch theo [QUY-TAC-DICH.md](QUY-TAC-DICH.md) và [GLOSSARY.md](GLOSSARY.md).
- Không đổi `name:` trong frontmatter, tên thư mục hay tên lệnh `/...`: skill khác gọi theo đúng chữ đó.
- Thêm skill mới thì khai báo đường dẫn trong `.claude-plugin/plugin.json`.

## Chỗ cố ý khác upstream

Khi sync, đừng "sửa lại" những chỗ này cho giống bản gốc:

- `setup-pre-commit`: upstream đã xoá skill này vì bước commit cuốn cả code đang làm dở của người dùng. vskills giữ skill và sửa bước đó: ghi lại `git status` từ đầu, chỉ stage đích danh file của skill, không commit khi đụng thay đổi có sẵn.
- `implement`: có thêm mục "Báo cáo cuối" (tối đa 5 dòng: Xong / Còn / Cần bạn), vì báo cáo dài khiến người dùng phải hỏi lại "tóm lại là sao".
- `wizard`: `_existing` và `write_env` trong `template.sh` hiểu thêm dòng `.env` viết tay dạng `export KEY=...` và `KEY="..." # ghi chú`; upstream làm hỏng giá trị ở hai dạng này.

## Kiểm tra

```bash
npm test               # frontmatter + installer
claude plugin validate .
```

## Phát hành (người duy trì)

1. Tăng `version` ở `package.json`, `.claude-plugin/plugin.json` và `.claude-plugin/marketplace.json`.
2. Chạy:

```bash
npm test
npm pack --dry-run     # xem file sẽ lên npm
npm publish            # cần npm login
git push
```
