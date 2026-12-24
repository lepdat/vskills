# Issue tracker: GitLab

Issue và spec của repo này nằm dưới dạng GitLab issue. Dùng CLI [`glab`](https://gitlab.com/gitlab-org/cli) cho mọi thao tác.

## Quy ước

- **Tạo issue**: `glab issue create --title "..." --description "..."`. Dùng heredoc cho description nhiều dòng. Truyền `--description -` để mở trình soạn thảo.
- **Đọc issue**: `glab issue view <number> --comments`. Dùng `-F json` để có output máy đọc được.
- **Liệt kê issue**: `glab issue list -O json` kèm các bộ lọc `--label` phù hợp.
- **Comment vào issue**: `glab issue note <number> --message "..."`. GitLab gọi comment là "notes".
- **Gắn / gỡ label**: `glab issue update <number> --label "..."` / `--unlabel "..."`. Nhiều label có thể ngăn cách bằng dấu phẩy hoặc lặp lại flag.
- **Đóng**: `glab issue close <number>`. `glab issue close` không nhận comment khi đóng, nên đăng lời giải thích trước bằng `glab issue note <number> --message "..."`, rồi mới đóng.
- **Merge request**: GitLab gọi PR là "merge request". Dùng `glab mr create`, `glab mr view`, `glab mr note create`, v.v.: `gh pr ...` nhưng thay `pr` bằng `mr`, và thay `comment --body` bằng `note create --message`.

Suy ra repo từ `git remote -v`; `glab` tự làm việc này khi chạy bên trong một bản clone.

## Merge requests as a triage surface (MR như một nguồn đầu vào cho triage)

**MRs as a request surface: no.** _(Đặt thành `yes` nếu repo này coi merge request từ bên ngoài là feature request; `/triage` đọc cờ này.)_

Khi đặt là `yes`, MR đi qua cùng bộ label và trạng thái như issue, dùng các lệnh `glab mr` tương ứng:

- **Đọc MR**: `glab mr view <number> --comments`, và `glab mr diff <number>` để xem diff.
- **Liệt kê MR bên ngoài để triage**: `glab mr list -O json`, rồi chỉ giữ các MR mà tác giả không phải member/owner của project (MR của người đóng góp, không phải việc đang làm dở của maintainer).
- **Comment / label / đóng**: `glab mr note create`, `glab mr update --label`/`--unlabel`, `glab mr close`.

Khác GitHub, GitLab đánh số issue và MR riêng, nên `#42` là rõ ràng một khi bạn biết maintainer đang nói tới loại nào.

## When a skill says "publish to the issue tracker" (Khi skill bảo "đăng lên issue tracker")

Tạo một GitLab issue.

## When a skill says "fetch the relevant ticket" (Khi skill bảo "lấy ticket liên quan")

Chạy `glab issue view <number> --comments`.

## Wayfinding operations (Các thao tác wayfinding)

Dùng bởi `/wayfinder`. **Map** là một issue duy nhất, với các issue **con** đóng vai trò ticket.

- **Map**: một issue duy nhất gắn label `wayfinder:map`, chứa body gồm Notes / Decisions-so-far / Fog. `glab issue create --label wayfinder:map`. (Ở các gói GitLab có epic gốc, có thể dùng một epic để chứa map; issue gắn label thì dùng được ở mọi nơi.)
- **Child ticket**: một issue có dòng `Part of #<map>` ở đầu description, được liên kết với map (`glab issue create --linked-issues <map> --link-type relates_to`), và gắn label `wayfinder:<type>` (`research`/`prototype`/`grilling`/`task`). Khi đã được nhận, ticket được assign cho dev đang dẫn dắt.
- **Blocking**: dùng **blocking link gốc của GitLab**, cách biểu diễn chuẩn và hiện được trên UI. Thêm bằng quick action `/blocked_by #<n>`, đăng dưới dạng một note (`glab issue note <child> --message "/blocked_by #<blocker>"`). Blocking link gốc là tính năng của gói Premium/Ultimate; ở gói free (hoặc nơi không có), quay về dùng dòng `Blocked by: #<n>, #<n>` ở đầu description. Một ticket được gỡ chặn khi mọi issue chặn nó đã đóng.
- **Frontier query**: liệt kê các issue con của map bằng `glab api projects/:id/issues/<map>/links`, giữ các issue còn mở có gắn label `wayfinder:<type>`; loại những cái còn issue chặn đang mở: một link `blocked_by` gốc tới issue đang mở (`glab api projects/:id/issues/<child-iid>/links`), hoặc có issue đang mở trong dòng `Blocked by`, hoặc đã có người được assign; cái đứng đầu theo thứ tự trong map được chọn.
- **Claim**: `glab issue update <n> --assignee @me`, thao tác ghi đầu tiên của phiên.
- **Resolve**: `glab issue note <n> --message "<answer>"`, rồi `glab issue close <n>`, rồi thêm một context pointer (tóm ý + link) dưới heading `## Decisions so far` của map.
