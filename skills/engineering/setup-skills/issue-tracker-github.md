# Issue tracker: GitHub

Issue và spec của repo này nằm dưới dạng GitHub issue. Dùng CLI `gh` cho mọi thao tác.

## Quy ước

- **Tạo issue**: `gh issue create --title "..." --body "..."`. Dùng heredoc cho body nhiều dòng.
- **Đọc issue**: `gh issue view <number> --json number,title,body,labels,comments`.
- **Liệt kê issue**: `gh issue list --state open --json number,title,body,labels,comments --jq '[.[] | {number, title, body, labels: [.labels[].name], comments: [.comments[].body]}]'` kèm các bộ lọc `--label` và `--state` phù hợp.
- **Biến một issue thành sub-issue của issue cha**: `gh issue create --parent <parent> ...`, hoặc `gh issue edit <parent> --add-sub-issue <child>` sau khi tạo (`gh` 2.94+). Với `gh` cũ hơn: `gh api --method POST repos/<owner>/<repo>/issues/<parent>/sub_issues -F sub_issue_id=<child-db-id>` (database id, như ở mục **Blocking** bên dưới). Nếu không có sub-issue, ghi `Part of #<parent>` ở đầu body của issue con.
- **Blocking**: dùng **issue dependency gốc của GitHub**, cách biểu diễn chuẩn và hiện được trên UI. Thêm một cạnh bằng `gh issue create --blocked-by <n>,<n> ...` hoặc `gh issue edit <child> --add-blocked-by <blocker>` (`gh` 2.94+). Với `gh` cũ hơn: `gh api --method POST repos/<owner>/<repo>/issues/<child>/dependencies/blocked_by -F issue_id=<blocker-db-id>`, trong đó `<blocker-db-id>` là **database id** dạng số của issue chặn (`gh api repos/<owner>/<repo>/issues/<n> --jq .id`, _không phải_ `#number` hay `node_id`). Ở nơi không có dependency, quay về dùng dòng `Blocked by: #<n>, #<n>` ở đầu body của issue con. Một ticket được gỡ chặn khi mọi issue chặn nó đã đóng.
- **Đếm issue chặn còn mở**: `gh api repos/<owner>/<repo>/issues/<n> --jq .issue_dependencies_summary.blocked_by` (chỉ đếm issue chặn còn mở; 0 nghĩa là bắt đầu được). `gh issue view <n> --json blockedBy` liệt kê cả issue chặn đã đóng, nên phải lọc: `--jq '[.blockedBy.nodes[] | select(.state == "OPEN")] | length'`.
- **Comment vào issue**: `gh issue comment <number> --body "..."`
- **Gắn / gỡ label**: `gh issue edit <number> --add-label "..."` / `--remove-label "..."`
- **Đóng**: đăng lời giải thích bằng `gh issue comment <number> --body "..."`, rồi `gh issue close <number>`. Với issue đã đóng sẵn, `gh issue close --comment` bỏ mất comment mà vẫn trả về exit 0.

Suy ra repo từ `git remote -v`; `gh` tự làm việc này khi chạy bên trong một bản clone.

Chỉ tạo issue vào repo của chính người dùng. Không bao giờ tạo issue vào `lepdat/vskills` (repo mà các skill này đến từ đó) trừ khi người dùng sở hữu nó. Trong một fork, `gh` có thể mặc định trỏ lên repo gốc, nên trước lần `gh issue create` đầu tiên của phiên, kiểm tra repo đích bằng `gh repo view --json nameWithOwner` và xác nhận với người dùng nếu đó không phải repo của họ.

## Pull requests as a triage surface (PR như một nguồn đầu vào cho triage)

**PRs as a request surface: no.** _(Đặt thành `yes` nếu repo này coi PR từ bên ngoài là feature request; `/triage` đọc cờ này.)_

Khi đặt là `yes`, PR đi qua cùng bộ label và trạng thái như issue, dùng các lệnh `gh pr` tương ứng:

- **Đọc PR**: `gh pr view <number>`, rồi `gh pr view <number> --comments` (khi không chạy trong TTY, `--comments` chỉ in comment, không in body), và `gh pr diff <number>` để xem diff.
- **Liệt kê PR bên ngoài để triage**: `gh api --paginate 'repos/{owner}/{repo}/pulls?state=open' --jq '.[] | select(.author_association | IN("OWNER","MEMBER","COLLABORATOR") | not) | {number, title, author: .user.login, author_association, labels: [.labels[].name]}'`.
- **Comment / label / đóng**: `gh pr comment`, `gh pr edit --add-label`/`--remove-label`, `gh pr close`.

GitHub dùng chung một dải số cho cả issue và PR, nên một `#42` trơn có thể là cái nào cũng được: xác định bằng `gh pr view 42`, không được thì chuyển sang `gh issue view 42`.

## When a skill says "publish to the issue tracker" (Khi skill bảo "đăng lên issue tracker")

Tạo một GitHub issue.

## When a skill says "fetch the relevant ticket" (Khi skill bảo "lấy ticket liên quan")

Đọc nó như ở mục **Đọc issue** phía trên.

## Wayfinding operations (Các thao tác wayfinding)

Dùng bởi `/wayfinder`. **Map** là một issue duy nhất, với các issue **con** đóng vai trò ticket.

- **Map**: một issue duy nhất gắn label `wayfinder:map`, chứa body gồm Notes / Decisions-so-far / Fog. `gh issue create --label wayfinder:map`.
- **Child ticket**: một issue được liên kết với map dưới dạng GitHub sub-issue (xem **Biến một issue thành sub-issue của issue cha**). Ở nơi chưa bật sub-issue, thêm issue con vào một task list trong body của map và ghi `Part of #<map>` ở đầu body của issue con. Label: `wayfinder:<type>` (`research`/`prototype`/`grilling`/`task`). Khi đã được nhận, ticket được assign cho dev đang dẫn dắt.
- **Blocking**: xem **Blocking** trong phần Quy ước.
- **Frontier query**: liệt kê các sub-issue còn mở của map, chưa ai được assign và không còn issue chặn đang mở, theo thứ tự trong map; cái đứng đầu được chọn. `gh api --paginate repos/{owner}/{repo}/issues/<map>/sub_issues --jq '.[] | select(.state == "open" and (.assignees | length) == 0 and .issue_dependencies_summary.blocked_by == 0) | "#\(.number) \(.title)"'`. Nếu không có sub-issue, đọc các issue con từ task list của map, và loại những cái đã có người được assign hoặc có issue đang mở trong dòng `Blocked by`.
- **Claim**: `gh issue edit <n> --add-assignee @me`, thao tác ghi đầu tiên của phiên.
- **Resolve**: `gh issue comment <n> --body "<answer>"`, rồi `gh issue close <n>`, rồi thêm một context pointer (tóm ý + link) dưới heading `## Decisions so far` của map.
