---
name: setup-skills
description: "Cấu hình repo này cho các skill engineering: thiết lập issue tracker, bộ tên label triage, cách bố trí tài liệu domain, ngôn ngữ tài liệu và giọng văn của agent. Chạy một lần trước khi dùng các skill engineering khác lần đầu."
disable-model-invocation: true
---

# Setup Skills

Dựng sẵn cấu hình theo từng repo mà các skill engineering mặc định là đã có:

- **Issue tracker**: issue nằm ở đâu (mặc định là GitHub; markdown cục bộ cũng được hỗ trợ sẵn)
- **Triage labels**: các chuỗi dùng cho năm vai trò triage chuẩn
- **Domain docs**: `GLOSSARY.md` và ADR nằm ở đâu, cùng các quy tắc đọc chúng dành cho skill sử dụng
- **Language & voice**: spec, ticket, PR, ADR viết bằng tiếng Việt hay tiếng Anh, và agent xưng hô thế nào khi làm việc với người dùng

Đây là skill chạy theo prompt, không phải script tất định. Khám phá, trình bày những gì tìm được, xác nhận với người dùng, rồi mới ghi.

## Quy trình

### 1. Khám phá

Xem repo hiện tại để hiểu trạng thái ban đầu. Đọc những gì đang có; đừng giả định:

- `git remote -v` và `.git/config`: đây có phải repo GitHub không? Repo nào?
- `AGENTS.md` và `CLAUDE.md` ở gốc repo: có file nào tồn tại không? Đã có section `## Agent skills` trong file nào chưa?
- `GLOSSARY.md` và `GLOSSARY-MAP.md` ở gốc repo, và các file cũ `CONTEXT.md` / `CONTEXT-MAP.md`. Nếu có file cũ và nó là glossary các thuật ngữ domain (không phải, chẳng hạn, file ngữ cảnh cho agent mà `CLAUDE.md` link tới), đề xuất `git mv` nó sang tên `GLOSSARY` tương ứng và đổi luôn các tên đó trong `docs/agents/domain.md`.
- `docs/adr/` và mọi thư mục `src/*/docs/adr/`
- `docs/agents/`: output trước đây của skill này đã tồn tại chưa?
- `.scratch/`: dấu hiệu cho thấy quy ước issue tracker bằng markdown cục bộ đang được dùng
- Skill `triage` đã được cài chưa? (một thư mục skill `triage` nằm cạnh thư mục này, hoặc `triage` có trong danh sách skill bạn đang có.) Điều này quyết định Section B có chạy hay không.
- Các [bounded context](https://martinfowler.com/bliki/BoundedContext.html), theo nghĩa của DDD. Gần như mọi repo chỉ có một.

### 2. Trình bày phát hiện và hỏi

Tóm tắt cái gì đã có và cái gì còn thiếu. Rồi đi lần lượt từng section. Một section, một câu trả lời, rồi sang section tiếp.

Mở đầu mỗi section bằng đáp án khuyến nghị để người dùng chấp nhận chỉ bằng một chữ. Chỉ thêm một dòng giải thích khi lựa chọn thật sự rẽ nhánh; bỏ qua hẳn section khi bước khám phá đã chốt được nó (Section B khi `triage` chưa cài, Section C khi chỉ có một bounded context).

**Section A: Issue tracker.**

> Giải thích: "Issue tracker" là nơi chứa issue của repo này. Các skill như `to-tickets`, `triage` và `to-spec` đọc từ đó và ghi vào đó. Chúng cần biết nên gọi `gh issue create`, ghi file markdown vào `.scratch/`, hay làm theo một quy trình khác do bạn mô tả. Chọn nơi bạn thực sự dùng để theo dõi công việc của repo này.

Lập trường mặc định: các skill này được thiết kế cho GitHub. Nếu một `git remote` trỏ tới GitHub, đề xuất GitHub. Nếu một `git remote` trỏ tới GitLab (`gitlab.com` hoặc host tự dựng), đề xuất GitLab. Ngoài ra (hoặc nếu người dùng muốn khác), đưa ra các lựa chọn:

- **GitHub**: issue nằm trong GitHub Issues của repo (dùng CLI `gh`)
- **GitLab**: issue nằm trong GitLab Issues của repo (dùng CLI [`glab`](https://gitlab.com/gitlab-org/cli))
- **Local markdown**: issue là các file trong `.scratch/<feature>/` ngay trong repo này (hợp với dự án làm một mình hoặc repo không có remote)
- **Khác** (Jira, Linear, v.v.): nhờ người dùng mô tả quy trình trong một đoạn văn; skill sẽ ghi lại nguyên dạng văn xuôi tự do

Ghi lựa chọn vào `docs/agents/issue-tracker.md`. Template GitHub và GitLab có cờ "PRs as a request surface", mặc định **tắt** (`no`). Cứ để tắt: người dùng nào muốn đưa PR từ bên ngoài vào hàng đợi triage có thể tự bật cờ trong file sau.

Tracker GitHub hoặc GitLab cần một repo kết nối được. Khi người dùng chọn một trong hai mà chưa có `git remote` nào trỏ tới host đó, hỏi họ URL repo rồi nối vào (`git init` nếu cần, `git remote add origin <url>`) trước khi đi tiếp. Xong khi `gh repo view` / `glab repo view` in ra được project từ trong thư mục này; nếu không được, dừng lại và báo người dùng còn thiếu gì.

**Section B: Bộ tên label triage.** Bỏ qua hẳn section này nếu skill `triage` chưa được cài (bước khám phá đã cho bạn biết), vì skill chưa cài thì không cần label.

Nếu đã cài, hỏi đúng một câu:

> Bạn có muốn giữ bộ label triage mặc định không? (khuyến nghị: **có**)

Mặc định là năm vai trò chuẩn, mỗi chuỗi label trùng với tên vai trò: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. Nếu **có**, ghi nguyên như vậy. Chỉ khi người dùng trả lời không, thường là vì tracker của họ đã dùng tên khác (ví dụ `bug:triage` thay cho `needs-triage`), mới thu thập các tên thay thế để `triage` gắn label sẵn có thay vì tạo bản trùng.

**Section C: Tài liệu domain.** Mặc định là **single-context** (một `GLOSSARY.md` + `docs/adr/` ở gốc repo). Cách này hợp với gần như mọi repo; ghi luôn, không cần hỏi.

Chỉ đề xuất **multi-context** (một `GLOSSARY-MAP.md` ở gốc trỏ tới các file `GLOSSARY.md` của từng context) khi bước khám phá thấy nhiều bounded context. Khi đó xác nhận người dùng muốn bố cục nào.

**Section D: Ngôn ngữ và giọng văn.** Hỏi đúng một câu:

> Tài liệu mà skill tạo ra (spec, ticket, PR, ADR, glossary, ghi chú triage) viết bằng **tiếng Việt** hay **tiếng Anh**? (khuyến nghị: **tiếng Việt**; chọn tiếng Anh nếu repo có người không đọc tiếng Việt hoặc là mã nguồn mở quốc tế)

Không hỏi về giọng văn; ghi mặc định bên dưới, người dùng tự sửa trong file nếu muốn khác.

Bất kể chọn ngôn ngữ nào, các nhãn cấu trúc mà skill khác đọc lại theo đúng chữ vẫn giữ tiếng Anh: heading của khối `## Agent skills`, heading của wayfinder map, `## Agent Brief`, `## Triage Notes`, tên label, các trường như `Status:` và `Blocked by:`. Chỉ nội dung và các heading tự do (như heading trong template spec) theo ngôn ngữ đã chọn.

### 3. Xác nhận và chỉnh sửa

Cho người dùng xem bản nháp của:

- Khối `## Agent skills` sẽ thêm vào file `CLAUDE.md` / `AGENTS.md` đang được sửa (xem bước 4 để biết quy tắc chọn file)
- Nội dung của `docs/agents/issue-tracker.md`, `docs/agents/domain.md` và `docs/agents/triage-labels.md` (file cuối chỉ khi `triage` đã cài)

Để họ chỉnh sửa trước khi ghi.

### 4. Ghi

**Chọn file để sửa:**

- Nếu có `CLAUDE.md`, sửa file đó.
- Nếu không mà có `AGENTS.md`, sửa file đó.
- Nếu cả hai đều không có, hỏi người dùng muốn tạo file nào; đừng chọn thay họ.

Không bao giờ tạo `AGENTS.md` khi đã có `CLAUDE.md` (hoặc ngược lại); luôn sửa file đã có sẵn.

Nếu file được chọn đã có khối `## Agent skills`, cập nhật nội dung của nó tại chỗ thay vì nối thêm một bản trùng. Đừng ghi đè những gì người dùng đã sửa ở các section xung quanh.

Khối cần ghi:

```markdown
## Agent skills

### Issue tracker

[tóm tắt một dòng: issue được theo dõi ở đâu]. See `docs/agents/issue-tracker.md`.

### Triage labels

[tóm tắt một dòng về bộ tên label]. See `docs/agents/triage-labels.md`.

### Domain docs

[tóm tắt một dòng về bố cục: "single-context" hoặc "multi-context"]. See `docs/agents/domain.md`.

### Language & voice

- Tài liệu skill tạo ra (spec, ticket, PR, ADR, glossary, ghi chú triage): viết bằng [tiếng Việt | tiếng Anh]. Nhãn cấu trúc mà skill khác đọc lại (heading `## Agent skills`, wayfinder map, `## Agent Brief`, `## Triage Notes`, label, `Status:`, `Blocked by:`) luôn giữ tiếng Anh. Mọi heading và nhãn hiển thị khác trong template (vd. "Cần làm gì", "Tiêu chí nghiệm thu", dòng tuyên bố AI của triage) viết theo ngôn ngữ tài liệu đã chọn ở trên.
- Trò chuyện với người dùng: tiếng Việt, như đồng nghiệp. Xưng "mình", gọi "bạn". Câu ngắn, vào thẳng việc, không rào đón, không khen xã giao. Thuật ngữ dev quen dùng (spec, ticket, PR, test, refactor...) để nguyên tiếng Anh.
```

Khối con `### Language & voice` luôn được ghi, kể cả khi người dùng chấp nhận mặc định.

Trên GitLab, kết thúc phần tóm tắt `### Issue tracker` bằng câu: "Viết mô tả merge request (MR) bằng skill `pr`."

Chỉ đưa khối con `### Triage labels` vào, và chỉ ghi `docs/agents/triage-labels.md`, khi `triage` đã cài và Section B đã chạy. Nếu không thì bỏ cả hai.

Khi Section B đã chạy trên GitHub hoặc GitLab, tạo từng label đã cấu hình mà tracker còn thiếu (`gh label create` / `glab label create`).

Sau đó ghi các file tài liệu, lấy các template mẫu trong thư mục skill này làm điểm khởi đầu:

- [issue-tracker-github.md](./issue-tracker-github.md): issue tracker GitHub
- [issue-tracker-gitlab.md](./issue-tracker-gitlab.md): issue tracker GitLab
- [issue-tracker-local.md](./issue-tracker-local.md): issue tracker bằng markdown cục bộ
- [triage-labels.md](./triage-labels.md): bảng ánh xạ label (chỉ khi `triage` đã cài)
- [domain.md](./domain.md): quy tắc đọc tài liệu domain + bố cục

Với issue tracker loại "khác", tự viết `docs/agents/issue-tracker.md` từ đầu dựa trên mô tả của người dùng.

### 5. Xong

Báo người dùng là thiết lập đã xong. Nhắc rằng ngôn ngữ và giọng văn nằm ngay trong khối `### Language & voice` của `CLAUDE.md` / `AGENTS.md`, sửa ở đó là có hiệu lực cho mọi skill. Nhắc rằng sau này họ có thể sửa thẳng `docs/agents/*.md`; chỉ cần chạy lại skill này khi muốn đổi issue tracker hoặc làm lại từ đầu.
