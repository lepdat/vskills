---
name: wayfinder
description: Lập kế hoạch cho một khối việc khổng lồ (nhiều hơn sức chứa của một phiên agent) dưới dạng một map chung gồm các ticket quyết định trên issue tracker của bạn, rồi giải quyết từng cái một cho tới khi đường tới đích đã rõ.
disable-model-invocation: true
---

Một ý tưởng còn lỏng lẻo vừa tới, quá lớn cho một phiên agent, và bị sương mù bao phủ: con đường từ đây tới **đích** (destination) chưa nhìn thấy được. Wayfinding là tìm ra con đường đó, không phải lao thẳng vào đích. Skill này vẽ con đường thành một **map chung** trên issue tracker của repo, rồi xử lý các **ticket quyết định** của nó (những câu hỏi mà lời giải là một quyết định, không phải các lát của một bản build cần thực thi) từng cái một cho tới khi lộ trình rõ ràng.

Đích thay đổi theo từng nỗ lực, và gọi tên nó là bước đầu tiên khi vẽ map: nó định hình mọi ticket. Đích có thể là một spec để bàn giao rồi lặp tiếp, một quyết định cần chốt trước khi bắt đầu lập kế hoạch, hoặc một thay đổi làm tại chỗ như một lần migrate cấu trúc dữ liệu. Map không gắn với domain nào: việc engineering, nội dung khoá học, bất cứ thứ gì hợp với hình dạng này.

## Lập kế hoạch, không bắt tay làm

Mặc định wayfinder là **lập kế hoạch**: mỗi ticket giải quyết một quyết định, và map xong khi con đường đã rõ, không còn gì phải quyết trước khi có người đi làm việc đó. Cảm giác muốn bắt tay làm luôn thường là tín hiệu bạn đã tới mép của map và đến lúc bàn giao. Một nỗ lực có thể ghi đè điều này trong **Notes** của nó, đưa việc thực thi vào chính map, nhưng nếu không có ghi đè đó thì tạo ra quyết định, không tạo ra sản phẩm bàn giao.

## Gọi bằng tên

Mỗi map và ticket đều là một issue, nên nó có một **tên**: tiêu đề của nó. Trong mọi thứ con người đọc (lời tường thuật, Decisions-so-far của map), gọi nó bằng tên đó, không bao giờ bằng id, số hay slug trơn. Một bức tường `#42, #43, #44` thì không đọc nổi; tên thì liếc là hiểu. Id và URL không biến mất; tên bọc link của nó, nhưng chúng nằm _bên trong_ tên, không bao giờ đứng thay cho tên.

## Map

Map là một issue duy nhất trên issue tracker của repo, gắn label `wayfinder:map`, là artifact chuẩn. Các ticket của nó là issue con của map.

Map là một **mục lục**, không phải kho chứa. Nó liệt kê các quyết định đã đưa ra và trỏ tới các ticket chứa chi tiết của chúng; một quyết định chỉ sống ở đúng một chỗ là ticket của nó, nên map không bao giờ nhắc lại quyết định, chỉ tóm ý và gắn link.

**Map, các ticket con, quan hệ chặn và truy vấn frontier nằm vật lý ở đâu là tuỳ tracker.** Issue tracker lẽ ra đã được cung cấp cho bạn. Nếu chưa, bảo người dùng chạy `/setup-skills`. Tra section "Wayfinding operations" trong tài liệu tracker để biết _repo này_ biểu diễn chúng ra sao. Nếu không có tracker nào được cung cấp, mặc định dùng tracker markdown cục bộ.

### Body của map

Toàn bộ map ở độ phân giải thấp, được nạp một lần mỗi phiên. Các ticket đang mở **không** được liệt kê: chúng là các issue con đang mở, tìm bằng truy vấn.

```markdown
## Destination

<chạm tới cuối map này trông như thế nào: spec, quyết định hoặc thay đổi mà nỗ lực này đang tìm đường tới. Một hai dòng; mọi phiên đều định hướng theo nó trước khi chọn ticket.>

## Notes

<domain; các skill mọi phiên nên tham khảo; các ưu tiên cố định cho nỗ lực này>

## Decisions so far

<!-- mục lục: mỗi ticket đã đóng một dòng, đủ để đánh giá độ liên quan, rồi mở link để xem chi tiết mà ticket chứa -->

- [<tiêu đề ticket đã đóng>](link): <tóm ý câu trả lời trong một dòng>

## Not yet specified

<!-- xem "Fog of war": sương mù trong phạm vi mà bạn chưa tách thành ticket được; tốt nghiệp thành ticket khi frontier tiến lên -->

## Out of scope

<!-- xem "Out of scope": việc bị xác định là nằm ngoài đích; đã đóng, không bao giờ tốt nghiệp -->
```

### Ticket

Mỗi ticket là một **issue con** của map; id issue trên tracker là danh tính của nó. Body của nó là câu hỏi, được định cỡ vừa một phiên agent 100K token:

```markdown
## Question

<quyết định hoặc cuộc điều tra mà ticket này giải quyết>
```

Mỗi ticket mang một label `wayfinder:<type>`, là một trong `research`, `prototype`, `grilling`, `task` (xem [Ticket Types](#ticket-types)). Label `wayfinder:` là label duy nhất mà map và các ticket của nó mang, không bao giờ là label triage như `ready-for-agent`: chúng là quyết định, không phải việc triển khai.

Một phiên **nhận** (claim) một ticket bằng cách assign nó cho dev đang dẫn dắt map, **trước tiên**, trước khi làm bất cứ gì, để các phiên chạy song song bỏ qua nó. Chính người được assign _là_ lời nhận: một ticket đang mở mà chưa assign là chưa ai nhận.

Quan hệ chặn dùng quan hệ dependency **gốc** của tracker: điều này thiết yếu vì nó hiển thị frontier một cách _trực quan_ ngay trong UI của tracker, nên con người thấy được cái gì đang lấy được mà không cần mở map. Chỉ tracker nào thiếu quan hệ chặn gốc mới quay về dùng quy ước ghi trong body. Một ticket **được gỡ chặn** khi mọi ticket chặn nó đã đóng; **frontier** là các ticket con đang mở, không bị chặn, chưa ai nhận, tức mép của vùng đã biết.

Câu trả lời không nằm trong body; nó được ghi lại khi giải quyết (xem [Xử lý map](#xử-lý-map)). Các asset tạo ra trong lúc giải quyết ticket được gắn link từ issue, không dán vào.

## Ticket Types

Mỗi ticket hoặc là **HITL** (human in the loop, làm _cùng_ một con người tự nói lên ý mình) hoặc là **AFK**, do agent tự dẫn dắt một mình. Ticket HITL chỉ được giải quyết qua cuộc trao đổi trực tiếp đó; agent không bao giờ đứng ra thay phần của con người (một agent hỏi vặn mà tự trả lời câu hỏi của chính nó là đã phá vỡ điều này).

- **Research** (AFK): đọc tài liệu, API bên thứ ba, hoặc tài nguyên cục bộ như knowledge base để tìm ra một sự thật mà một quyết định đang chờ. Được giải quyết bởi một subagent gọi Skill tool với "research". Nó luôn chặn một ticket grilling, nơi các phát hiện được đem ra bàn. Dùng khi cần kiến thức nằm ngoài thư mục làm việc hiện tại.
- **Prototype** (HITL): gọi Skill tool với "prototype". Gắn link prototype như một asset. Dùng khi câu hỏi then chốt là "nó nên trông thế nào" hay "nó nên hành xử thế nào".
- **Grilling** (HITL): trò chuyện. Trường hợp mặc định. Luôn gọi Skill tool hai lần, cho "grilling" và "domain-modeling".
- **Task** (HITL hoặc AFK): việc thủ công phải làm xong trước khi có thể đưa ra một _quyết định_: không có gì để quyết, để làm prototype hay để research, nhưng cuộc thảo luận bị chặn cho tới khi việc đó xong. Đăng ký một dịch vụ để đánh giá API của nó, cấp quyền truy cập, chuyển dữ liệu để nhìn được hình dạng của nó. Đây là loại duy nhất _làm_ thay vì quyết, và nó có chỗ đứng nhờ gỡ chặn một quyết định, không phải nhờ mang tới đích. Agent tự dẫn dắt một mình khi có thể (AFK); nếu không thì đưa cho con người một checklist chính xác (HITL). Được giải quyết khi việc đã xong; câu trả lời ghi lại những gì đã làm và mọi sự thật phát sinh (chỗ lưu credentials, URL mới, số dòng) mà các ticket sau phụ thuộc vào.

## Fog of war (Sương mù chiến tranh)

Map _cố ý_ chưa đầy đủ: đừng vẽ những gì bạn chưa nhìn thấy. Bên ngoài các ticket đang sống là **sương mù chiến tranh** (fog of war): cái nhìn lờ mờ về các quyết định và cuộc điều tra mà bạn biết là sắp tới nhưng chưa chốt được, vì chúng treo vào các câu hỏi vẫn còn mở. Giải quyết một ticket sẽ xua sương mù phía trước nó, cho những gì giờ đã đặc tả được tốt nghiệp thành ticket mới, từng cái một, cho tới khi đường tới đích đã rõ và không còn ticket nào.

Section **Not yet specified** (Chưa đặc tả được) của map là nơi ghi lại cái nhìn lờ mờ đó: câu hỏi đang ngờ tới, vùng cần quay lại sau. Đó là frontier chưa khám phá _hướng về_ đích: mọi thứ ở đây đều trong phạm vi, chỉ là chưa đủ sắc nét để thành ticket. Viết sơ sài hay đầy đủ tuỳ theo tầm nhìn cho phép; nó đồng thời là biển chỉ đường cho cộng sự đọc để biết nỗ lực đang đi về đâu.

**Sương mù hay ticket?** Phép thử là bạn có thể phát biểu câu hỏi một cách chính xác ngay bây giờ hay không, _không phải_ là bạn có trả lời được nó ngay bây giờ hay không.

- **Làm ticket khi** câu hỏi đã sắc nét, kể cả khi nó đang bị chặn và bạn chưa thể làm gì với nó.
- **Ghi vào Not yet specified khi** bạn chưa thể diễn đạt nó sắc nét như vậy. Đừng cắt sẵn sương mù thành các mẩu cỡ ticket: nó thô hơn một ticket, và một mảng có thể tốt nghiệp thành vài ticket, hoặc không cái nào, khi frontier chạm tới nó.

**Not yet specified** không chứa những gì đã quyết (Decisions so far), những gì đã là ticket đang sống, và những gì nằm ngoài phạm vi (section tiếp theo).

## Out of scope (Ngoài phạm vi)

Sương mù chỉ tụ lại _hướng về_ đích. Đích cố định phạm vi, nên việc nằm bên ngoài nó là **ngoài phạm vi**: đó không phải sương mù, và không thuộc về **Not yet specified**. Nó có section **Out of scope** riêng trên map: những việc bạn đã chủ động loại khỏi nỗ lực _này_. Thứ đưa nó vào đây là phạm vi, không phải độ sắc nét.

Việc ngoài phạm vi không bao giờ tốt nghiệp (frontier dừng ở đích), nên nó chỉ quay lại nếu đích được vẽ lại, và khi đó là một nỗ lực mới, không phải tiếp tục cái cũ.

Xác định một thứ là ngoài phạm vi là hành động khoanh phạm vi, không phải một bước trên lộ trình. Khi một ticket đã tồn tại hoá ra nằm quá đích (bị đưa nhầm vào phạm vi lúc vẽ map, hoặc bị một lời giải làm lộ ra), **đóng nó** (ticket đã đóng chắc chắn nằm ngoài frontier) và để lại một dòng trong section **Out of scope**: tóm ý kèm lý do nó ngoài phạm vi, gắn link tới ticket đã đóng. Nó không được đưa vào **Decisions so far**, nơi ghi lại lộ trình thực sự đã đi; một ranh giới phạm vi không phải một bước trên đó.

## Cách gọi

Hai chế độ. Dù chế độ nào, **không bao giờ giải quyết quá một ticket mỗi phiên**, ngoại trừ ticket research.

### Chart the map (Vẽ map)

Người dùng gọi kèm một ý tưởng còn lỏng lẻo.

1. **Gọi tên đích.** Gọi Skill tool hai lần, cho "grilling" và "domain-modeling", để chốt map này đang tìm đường tới đâu: spec, quyết định hay thay đổi. Đích cố định phạm vi, nên được chốt trước tiên.
2. **Vẽ frontier.** Hỏi vặn lần nữa, lần này **theo chiều rộng**: toả ra khắp không gian thay vì đào sâu vào một nhánh, làm lộ ra các quyết định còn mở và những bước đầu tiên làm được ngay. **Nếu bước này không làm lộ ra sương mù nào** (đường tới đích đã rõ, cả hành trình đủ nhỏ cho một phiên), bạn không cần map. Dừng lại và hỏi người dùng muốn tiếp tục thế nào.
3. **Tạo map** (label `wayfinder:map`): điền Destination và Notes, để trống Decisions-so-far, phác sương mù vào **Not yet specified**.
4. **Tạo các ticket bạn đặc tả được ngay bây giờ** dưới dạng issue con của map, rồi nối các cạnh chặn trong **lượt thứ hai** (issue cần có id trước khi tham chiếu được lẫn nhau). Viết các tham chiếu chéo cũng trong lượt đó, bằng id thật: một placeholder `#<n>` sẽ tự link tới một issue không liên quan. Việc nối cạnh phân chúng thành nhóm thuộc frontier và nhóm bị chặn; mọi thứ bạn chưa đặc tả được thì ở lại trong sương mù: section **Not yet specified**.
5. **Phóng các subagent research.** Với mỗi ticket `research` vừa tạo, khởi chạy một subagent với context window mới, gọi Skill tool với "research" để giải quyết nó song song, ghi kết quả lên một branch dùng-xong-bỏ `research/<name>` với một context pointer từ ticket. Push branch nhưng không mở PR: nó không bao giờ được merge.
6. Dừng: vẽ map là việc của một phiên; nó không tự tay giải quyết ticket nào.

### Xử lý map

Người dùng gọi kèm một map (URL hoặc số). Ticket là **tuỳ chọn**: nếu không có, bạn là người chọn quyết định tiếp theo, không phải người dùng.

1. Nạp **map**: cái nhìn độ phân giải thấp, không phải body của mọi ticket.
2. Chọn ticket. Nếu người dùng đã nêu tên một ticket, dùng nó. Nếu không, lấy ticket frontier đầu tiên theo thứ tự; nếu không còn ticket nào, hỏi người dùng cách biến **Not yet specified** thành ticket: map chưa xong cho tới khi mục đó trống. **Nhận nó**: assign cho chính bạn trước khi làm bất cứ gì.
3. Giải quyết nó theo loại mà label `wayfinder:<type>` của nó chỉ định (xem [Ticket Types](#ticket-types)). Đọc label, không chỉ đọc body: body không bao giờ ghi loại. **Zoom khi cần**: lấy toàn bộ body của bất kỳ ticket liên quan hoặc đã đóng nào khi cần; gọi Skill tool cho những skill mà khối `## Notes` nêu tên. Nếu phân vân, gọi Skill tool hai lần, cho "grilling" và "domain-modeling".
4. Ghi lại lời giải: đăng câu trả lời thành một **comment giải quyết**, **đóng** issue, và **thêm một context pointer** dưới heading `## Decisions so far` của map.
5. Thêm các ticket mới lộ ra (tạo-rồi-nối); cho tốt nghiệp phần sương mù mà câu trả lời đã khiến đặc tả được, xoá từng mảng đã tốt nghiệp khỏi **Not yet specified** để nó chỉ còn tồn tại dưới dạng ticket mới. Nếu câu trả lời cho thấy một ticket (ticket này hoặc ticket khác) nằm quá đích, **xác định nó là ngoài phạm vi** thay vì giải quyết nó trên lộ trình. Nếu quyết định làm mất hiệu lực các phần khác của map, cập nhật hoặc xoá các ticket đó.

Người dùng có thể chạy song song các ticket không bị chặn, nên hãy tính tới việc các phiên khác đang sửa tracker cùng lúc.
