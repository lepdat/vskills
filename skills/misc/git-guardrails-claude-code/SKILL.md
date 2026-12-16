---
name: git-guardrails-claude-code
description: Cài hook cho Claude Code để chặn các lệnh git nguy hiểm (push, reset --hard, clean, branch -D, v.v.) trước khi chúng chạy. Dùng khi người dùng muốn ngăn các thao tác git phá huỷ, thêm hook an toàn cho git, hoặc chặn git push/reset trong Claude Code, hoặc nói "chặn git push", "rào chắn git", "cấm agent push".
---

# Cài rào chắn git

Cài một hook PreToolUse chặn đứng các lệnh git nguy hiểm trước khi Claude chạy chúng.

## Những gì bị chặn

- `git push` (mọi biến thể, kể cả `--force`)
- `git reset --hard`
- `git clean -f` / `git clean -fd`
- `git branch -D`
- `git checkout .` / `git restore .`

Khi bị chặn, Claude thấy một thông báo cho biết nó không có quyền dùng các lệnh này.

## Các bước

### 1. Hỏi phạm vi

Hỏi người dùng: cài cho **chỉ project này** (`.claude/settings.json`) hay **mọi project** (`~/.claude/settings.json`)?

### 2. Copy script hook

Script đi kèm nằm ở: [scripts/block-dangerous-git.sh](scripts/block-dangerous-git.sh)

Copy nó tới vị trí đích tuỳ theo phạm vi:

- **Project**: `.claude/hooks/block-dangerous-git.sh`
- **Global**: `~/.claude/hooks/block-dangerous-git.sh`

Cho nó quyền thực thi bằng `chmod +x`.

### 3. Thêm hook vào settings

Thêm vào file settings tương ứng:

**Project** (`.claude/settings.json`):

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [
          {
            "type": "command",
            "command": "\"$CLAUDE_PROJECT_DIR\"/.claude/hooks/block-dangerous-git.sh"
          }
        ]
      }
    ]
  }
}
```

**Global** (`~/.claude/settings.json`):

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [
          {
            "type": "command",
            "command": "~/.claude/hooks/block-dangerous-git.sh"
          }
        ]
      }
    ]
  }
}
```

Nếu file settings đã tồn tại, merge hook vào mảng `hooks.PreToolUse` hiện có. Đừng ghi đè các setting khác.

### 4. Hỏi về tuỳ biến

Hỏi người dùng có muốn thêm hay bớt pattern nào trong danh sách chặn không. Sửa script đã copy cho phù hợp.

### 5. Kiểm chứng

Chạy một test nhanh:

```bash
echo '{"tool_input":{"command":"git push origin main"}}' | <path-to-script>
```

Phải thoát với code 2 và in một thông báo BLOCKED ra stderr.
