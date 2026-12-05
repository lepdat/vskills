# Định dạng báo cáo HTML

Bản rà soát kiến trúc được render thành một file HTML tự chứa duy nhất trong thư mục temp của hệ điều hành. Cả Tailwind lẫn Mermaid đều lấy từ CDN. Mermaid xử lý ổn định các sơ đồ dạng đồ thị; div tự dựng và SVG inline lo các hình minh hoạ mang tính biên tập hơn (sơ đồ khối lượng, mặt cắt). Trộn cả hai: đừng dựa vào Mermaid cho mọi thứ, nó sẽ bắt đầu trông nhàm chán đại trà.

## Khung (Scaffold)

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Architecture review for {{repo name}}</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script type="module">
      import mermaid from "https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs";
      mermaid.initialize({ startOnLoad: true, theme: "neutral", securityLevel: "loose" });
    </script>
    <style>
      /* small custom layer for things Tailwind doesn't cover cleanly:
         dashed seam lines, hand-drawn-feeling arrow heads, etc. */
      .seam { stroke-dasharray: 4 4; }
      .leak { stroke: #dc2626; }
      .deep { background: linear-gradient(135deg, #0f172a, #1e293b); }
    </style>
  </head>
  <body class="bg-stone-50 text-slate-900 font-sans">
    <main class="max-w-5xl mx-auto px-6 py-12 space-y-12">
      <header>...</header>
      <section id="candidates" class="space-y-10">...</section>
      <section id="top-recommendation">...</section>
    </main>
  </body>
</html>
```

## Header

Tên repo, ngày, và một chú giải gọn: hộp viền liền = module, đường nét đứt = seam, mũi tên đỏ = rò rỉ, hộp tối viền dày = deep module. Không có đoạn mở đầu. Vào thẳng các ứng viên.

## Card ứng viên

Sơ đồ gánh phần chính. Văn xuôi thưa, mộc, và dùng các thuật ngữ trong glossary (từ skill `/codebase-design`) mà không rườm rà.

Mỗi ứng viên là một `<article>`:

- **Title**: ngắn, gọi tên việc làm sâu (ví dụ "Thu gọn pipeline tiếp nhận Order").
- **Badge row**: mức độ khuyến nghị (`Strong` = emerald, `Worth exploring` = amber, `Speculative` = slate), cộng một tag cho loại dependency (`in-process`, `local-substitutable`, `ports & adapters`, `mock`).
- **Files**: danh sách font monospace, `font-mono text-sm`.
- **Before / After diagram**: phần trung tâm. Hai cột, đặt cạnh nhau. Xem các mẫu bên dưới.
- **Problem**: một câu. Cái gì đang đau.
- **Solution**: một câu. Cái gì thay đổi.
- **Wins**: gạch đầu dòng, mỗi dòng ≤6 từ. Ví dụ "Test chạm một interface", "Logic giá thôi rò rỉ", "Xoá 4 wrapper shallow".
- **ADR callout** (nếu có): một dòng trong một hộp nền màu amber nhạt.

Không có đoạn giải thích nào. Nếu sơ đồ cần một đoạn văn mới hiểu được, vẽ lại sơ đồ.

## Các mẫu sơ đồ

Chọn mẫu hợp với ứng viên. Trộn chúng. Đừng để mọi sơ đồ trông giống nhau. Sự đa dạng là một phần của mục đích.

### Mermaid graph (con ngựa thồ cho dependency / luồng gọi)

Dùng Mermaid `flowchart` hoặc `graph` khi ý chính là "X gọi Y gọi Z, nhìn mớ bòng bong này đi." Bọc nó trong một card style bằng Tailwind để nó không trông như từ trên trời rơi xuống. Style bằng classDef để tô đỏ các cạnh rò rỉ và tô tối deep module. Sequence diagram hợp với kiểu "trước: 6 lượt đi-về; sau: 1."

```html
<div class="rounded-lg border border-slate-200 bg-white p-4">
  <pre class="mermaid">
    flowchart LR
      A[OrderHandler] --> B[OrderValidator]
      B --> C[OrderRepo]
      C -.leak.-> D[PricingClient]
      classDef leak stroke:#dc2626,stroke-width:2px;
      class C,D leak
  </pre>
</div>
```

### Hộp-và-mũi-tên tự dựng (khi layout của Mermaid chống lại bạn)

Module là các `<div>` có viền và nhãn. Mũi tên là các phần tử SVG inline `<line>` hoặc `<path>` đặt absolute bên trên một container relative. Dùng cách này khi bạn muốn sơ đồ "sau" trông như một deep module viền dày với phần bên trong mờ xám, vì Mermaid không render được thứ đó với đúng độ nặng.

### Mặt cắt (hợp cho shallowness theo lớp)

Xếp chồng các dải ngang (`h-12 border-l-4`) để cho thấy các lớp mà một lời gọi phải đi qua. Trước: 6 lớp mỏng, lớp nào cũng chẳng làm gì. Sau: 1 dải dày gắn nhãn trách nhiệm đã được gom lại.

### Sơ đồ khối lượng (hợp cho kiểu "interface rộng bằng phần cài đặt")

Hai hình chữ nhật cho mỗi module: một cho diện tích bề mặt interface, một cho phần cài đặt. Trước: hình chữ nhật interface cao gần bằng hình chữ nhật phần cài đặt (shallow). Sau: hình chữ nhật interface thấp, hình chữ nhật phần cài đặt cao (deep).

### Thu gọn call graph

Trước: một cây lời gọi hàm render thành các hộp lồng nhau. Sau: cũng cây đó được thu lại thành một hộp, với các lời gọi giờ đã thành nội bộ hiện mờ bên trong.

## Hướng dẫn style

- Thiên về kiểu biên tập, không phải kiểu dashboard doanh nghiệp. Khoảng trắng rộng rãi. Font serif tuỳ chọn cho heading (`font-serif` hợp với stone/slate).
- Dùng màu tiết kiệm: một màu nhấn (emerald hoặc indigo) cộng đỏ cho rò rỉ và amber cho cảnh báo.
- Giữ sơ đồ cao khoảng ~320px để trước/sau nằm cạnh nhau thoải mái mà không phải cuộn.
- Dùng `text-xs uppercase tracking-wider` cho nhãn module bên trong sơ đồ, để chúng đọc ra kiểu bản vẽ kỹ thuật, không giống UI.
- Script duy nhất là Tailwind CDN và lệnh import Mermaid ESM. Ngoài ra báo cáo là tĩnh: không có code ứng dụng, không có tương tác nào ngoài việc Mermaid tự render.

## Section Top recommendation

Một card lớn hơn. Tên ứng viên, một câu nói vì sao, link neo tới card của nó. Thế thôi.

## Giọng văn

Lời thường, súc tích, nhưng các danh từ và động từ kiến trúc lấy thẳng từ skill `/codebase-design`. Súc tích không phải cái cớ để trôi khỏi thuật ngữ.

**Dùng đúng:** module, interface, implementation (phần cài đặt), depth (độ sâu), deep, shallow, seam, adapter, leverage (đòn bẩy), locality (tính cục bộ).

**Không bao giờ thay bằng:** component, service, unit (thay cho module) · API, signature (thay cho interface) · boundary (thay cho seam) · layer, wrapper (thay cho module, khi ý bạn là module).

**Các cách diễn đạt hợp phong cách:**

- "Module tiếp nhận Order là shallow: interface gần trùng với phần cài đặt."
- "Logic giá rò rỉ qua seam."
- "Làm sâu: một interface, một chỗ để test."
- "Hai adapter biện minh cho seam: HTTP ở prod, in-memory trong test."

**Các gạch đầu dòng Wins** gọi tên cái lợi bằng thuật ngữ trong glossary: *"tính cục bộ: bug tập trung trong một module"*, *"đòn bẩy: một interface, N chỗ gọi"*, *"interface co lại; phần cài đặt hấp thụ các wrapper"*. Đừng viết *"dễ bảo trì hơn"* hay *"code sạch hơn"*, vì những từ đó không có trong glossary và không xứng có chỗ.

Không rào đón, không hắng giọng, không "đáng chú ý là…". Nếu một câu có thể thành gạch đầu dòng, biến nó thành gạch đầu dòng. Nếu một gạch đầu dòng có thể cắt, cắt nó. Nếu một thuật ngữ không có trong glossary của `/codebase-design`, tìm một từ có trong đó trước khi tự chế từ mới.
