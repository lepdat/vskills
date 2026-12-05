---
name: pr
description: "Dùng khi viết body của một PR."
metadata:
  credits:
    skill: show-me
    author: Dex Horthy
    organisation: Humanlayer
    url: "https://github.com/humanlayer/skills/blob/main/plugins/show-me/skills/show-me/SKILL.md"
---

Dùng mẫu này để viết body PR:

```markdown
## Summary

<sơ đồ, phác thảo diff, hoặc cây>

## Evidence

- **Before:** <ảnh chụp màn hình/output/lần chạy test thất bại>
  **After:** <ảnh chụp màn hình/output/lần chạy test thành công>

## Merge Danger

**Door:** <một chiều hoặc hai chiều>

<tuỳ chọn: mô tả>

**Blast Radius:** <mô tả một từ>

<tuỳ chọn: các hệ quả tiềm ẩn khi merge>
```

## Các section

Bỏ mọi lời dẫn và giữ phần văn ngắn gọn. Dùng ngôn ngữ domain của người dùng từ `GLOSSARY.md`.

### Summary (Tóm tắt)

Chọn góc nhìn nhỏ nhất đủ làm rõ ý chính.

- Thể hiện logic hay thuật toán bằng pseudocode:

```text
on(save)
  if content is unchanged
    return cached result
  write new content
  return fresh result
```

- Thể hiện luồng điều khiển lúc chạy bằng cây lời gọi:

```text
submitForm
  createSession
    persistPrompt
    launchAgent
  navigateToSession
```

- Thể hiện cấu trúc UI bằng cây component, kèm state và ranh giới module quan trọng:

```text
<SessionPage> (apps/example/src/routes/session.tsx)
  useSessionEvents()
  <SessionToolbar>
    <RunSkillButton> (packages/ui)
```

- Thể hiện trách nhiệm của file hay một refactor diện rộng bằng cây file nông:

```text
src/
├── commands/       # parses user actions
├── sessions/       # owns session state
└── transport/      # sends API requests
```

- Thể hiện tương tác giữa các component, luồng điều khiển, hay luồng dữ liệu bằng Mermaid:

```mermaid
sequenceDiagram
    participant User
    participant UI
    participant Daemon
    User->>UI: choose command
    UI->>Daemon: send expanded prompt
    Daemon-->>UI: stream result
```

- Dùng `diff` khi ý chính là cái gì thay đổi và hình dạng xung quanh đã có sẵn. Chọn hình dạng diff khớp với chủ đề.

Với thay đổi component:

```diff
 <SessionPage>
   useSessionEvents()
   <SessionToolbar>
+    <RunSkillButton />
   <SessionTimeline>
+    <SkillResultCard />
```

Với thay đổi bố cục file:

```diff
 src/
 ├── commands/
+│   └── show-me.ts       # expands the slash command
 ├── sessions/
-└── transport.ts
+└── transport/
+    ├── client.ts
+    └── stream.ts
```

Với thay đổi cây lời gọi hay call stack:

```diff
 submitForm
   createSession
     persistPrompt
+    expandSkillMention
     launchAgent
-  navigateToSession
+  navigateToSession
+    subscribeToEvents
```

Với thay đổi state hay luồng điều khiển:

```diff
 on(save)
-  write content
+  if content is unchanged
+    return cached result
+  write new content
+  invalidate cache
```

- Hiện toàn bộ khối khi phần lớn của nó là mới, khi bỏ bớt context sẽ che mất quyền sở hữu hay thứ tự, hoặc khi người dùng cần một hình dạng đích copy được:

```ts
function expandSkill(command: string): string {
  const skillName = command.slice(1);
  return `use the ${skillName} skill`;
}
```

#### Hướng dẫn

Đặt mỗi hình minh hoạ cạnh đoạn văn ngắn mà nó hỗ trợ. Chỉ giữ những lời gọi, file, prop, state, và ranh giới cần thiết để trả lời câu hỏi hiện tại của người dùng hoặc các lựa chọn để giải quyết điểm thảo luận hiện tại.

Bạn có thể dùng một trong số này, có thể dùng vài cái, nhưng khó mà dùng tới tất cả. Tự phán đoán và đừng làm người dùng ngợp.

### Evidence (Bằng chứng)

Bằng chứng cụ thể rằng thay đổi chạy được. Cho thấy trước và sau.

Ảnh chụp màn hình là hạng S - khi môi trường đã được thiết lập cho việc đó và thay đổi là về mặt hiển thị.

Bằng chứng dựa trên việc chạy là hạng A. Kết quả test, output console. Cho thấy chính xác test giờ đây từ thất bại thành thành công, dùng pseudocode.

### Merge Danger (Rủi ro khi merge)

Mô tả đây là cửa một chiều hay cửa hai chiều. Bạn có thể đi ngược lại qua cửa hai chiều, nhưng không thể với cửa một chiều. Một PR rollback rẻ thì rủi ro thấp hơn. Các thay đổi liên quan tới hành động phá huỷ hay quyết định khó đảo ngược là cửa một chiều.

Blast radius (bán kính ảnh hưởng) là tác động hay phạm vi tiềm ẩn của các thay đổi mà PR này đưa vào. Xem xét mọi khả năng. Ví dụ như layout bị xô lệch, làm hỏng phía sử dụng, khả năng hiển thị trên mobile, v.v.
