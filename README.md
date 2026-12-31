# Apparatus — Atlas dụng cụ khoa học

Trang tra cứu dụng cụ thí nghiệm hóa học, vật lý, sinh học: mỗi dụng cụ dùng để làm gì, dùng thế nào, thay bằng gì, cần lưu ý gì, và **nối được với dụng cụ nào, theo kiểu nào** để lắp thành một bộ thí nghiệm.

Hiện có 141 dụng cụ, 10 kiểu nối, 25 bộ lắp mẫu, bằng **tiếng Anh (mặc định) và tiếng Việt**. Đổi ngôn ngữ ở ô EN / VI trên đầu trang.

## Chạy

Cần [Bun](https://bun.sh) ≥ 1.1, và `bun` phải có trong `PATH` khi build (bước dựng sẵn HTML chạy bằng Bun).

```sh
bun install
bun run dev        # máy chủ phát triển (Vite), cổng DEV_PORT
bun run check      # kiểm tra kiểu + test trên dữ liệu
bun run build      # ra dist/: gói JS/CSS, HTML dựng sẵn cho từng trang, _headers và _redirects
bun run preview    # xem bản build bằng Vite, cổng PREVIEW_PORT (không có tiêu đề, không có chuyển hướng)
bun run pages      # chạy dist/ đúng như Cloudflare Pages sẽ chạy, cổng PAGES_PORT (cần Node.js, xem dưới)
bun run test:browser   # mở bản build trong Chrome, dưới đúng tiêu đề của bản triển khai
```

Cấu hình chạy và triển khai nằm ở **một chỗ**, tệp `.env` (đọc ở `vite.config.ts`):

| Biến | Dùng cho |
| --- | --- |
| `DEV_PORT` | cổng `bun run dev` |
| `PREVIEW_PORT` | cổng `bun run preview` |
| `PAGES_PORT` | cổng `bun run pages` |
| `BASE_PATH` | thư mục gốc khi triển khai, mặc định `/` |
| `SITE_URL` | địa chỉ tuyệt đối của trang, cho `canonical`, `hreflang`, sitemap (để trống thì bỏ qua) |

Các cổng được chọn ngẫu nhiên trong khoảng 20000–59999 để không trùng project khác. Cổng bận thì Vite dừng và báo lỗi (`strictPort`) chứ không tự nhảy sang cổng khác, nên địa chỉ trang luôn cố định. Muốn đổi cho riêng máy mình, ghi vào `.env.local` (không đưa vào git).

`bun run pages` tải Wrangler ở lần chạy đầu, không cần tài khoản Cloudflare. Wrangler phải chạy bằng Node.js: máy chỉ có Bun thì máy chủ vẫn lên nhưng mọi địa chỉ trả 503 kèm lời báo "Run this using Node.js".

## Triển khai

`bun run build` cho ra `dist/`, một trang tĩnh hoàn chỉnh, đặt lên máy chủ tĩnh nào cũng được. Kho này triển khai nó lên [Cloudflare Pages](https://pages.cloudflare.com), xem [Cloudflare Pages](#cloudflare-pages) bên dưới.

- **Mỗi trang, mỗi ngôn ngữ có một tệp HTML dựng sẵn** (`scripts/prerender.tsx`, chạy cuối bước build): `dist/index.html`, `dist/apparatus/beaker/index.html`, `dist/vi/apparatus/beaker/index.html`… HTML có đủ nội dung, tiêu đề, mô tả, `lang` đúng ngôn ngữ và đọc được khi chưa chạy JavaScript. Sau đó React gắn vào chính HTML ấy (hydrate) chứ không vẽ lại. Danh sách trang suy ra từ dữ liệu, nên thêm dụng cụ, bộ lắp hay kiểu nối thì trang mới tự được dựng.
- **URL luôn kết thúc bằng `/`** (`/vi/apparatus/beaker/`) để khớp thẳng thư mục chứa `index.html`; máy chủ không cần luật rewrite. Gõ thiếu `/` thì máy chủ (hoặc trang) tự thêm.
- **`dist/404.html`** cho đường dẫn không tồn tại. Phần lớn dịch vụ tĩnh (Netlify, Cloudflare Pages, GitHub Pages…) tự dùng tệp này. Với nginx: `try_files $uri $uri/ =404;` và `error_page 404 /404.html;`.
- **Đặt ở thư mục con** (ví dụ `https://example.org/apparatus/`): đặt `BASE_PATH=/apparatus/` rồi build lại. Mọi liên kết, tài nguyên và HTML dựng sẵn đều theo đường dẫn này.
- **`SITE_URL`** (đang là `https://apparatus.p10node.org`): khi có giá trị, mỗi trang có thêm `canonical`, `hreflang` (en, vi, x-default) và `og:url`; build sinh thêm `sitemap.xml` (kèm liên kết các bản ngôn ngữ) và `robots.txt` (chỉ khi `BASE_PATH=/`). Để trống thì bỏ qua các thứ này, vì chúng cần URL tuyệt đối.
- Trang `/dev/...` (xem hình, xem sơ đồ khi phát triển) không được dựng sẵn và không có trong sitemap. Trên máy chủ tĩnh, chúng đi qua `404.html` rồi trình duyệt tự vẽ.
- **`dist/_headers` và `dist/_redirects`** (`scripts/pages-files.ts`, chạy cuối bước build) là hai tệp Cloudflare Pages đọc; máy chủ khác bỏ qua chúng.

### Cloudflare Pages

Pages phục vụ `dist/` đúng với cách trang được dựng, không cần cấu hình thêm: `/apparatus/beaker/` lấy `apparatus/beaker/index.html`, thiếu `/` cuối thì chuyển hướng 308 sang địa chỉ có `/`, địa chỉ lạ trả `404.html` với mã 404.

- **`_headers`**: `Content-Security-Policy` chỉ cho tải tệp của chính trang (không `unsafe-inline`), các tiêu đề bảo mật thường gặp, bộ nhớ đệm một năm cho `/assets/*` (tên tệp có mã băm), và `noindex` cho các địa chỉ `*.pages.dev`. Đoạn script nhúng ở đầu trang (`src/boot.ts`) được CSP cho phép bằng mã băm sha256, tính lại từ các trang vừa dựng ở mỗi lần build, nên sửa đoạn script đó không cần sửa gì khác.
- **`_redirects`**: `/en/…` (tiền tố thừa của ngôn ngữ mặc định) → địa chỉ không tiền tố, bằng 301.
- Thêm một nguồn bên ngoài (phông, ảnh, API, script đo lượt xem…) thì phải thêm nó vào CSP trong `scripts/pages-files.ts`, nếu không trình duyệt sẽ chặn. `bun run test:browser` bắt được lỗi này trước khi triển khai.

CI ([.github/workflows/ci.yml](.github/workflows/ci.yml)) chạy ở mỗi lần push và mỗi pull request: `bun run check`, `bun run build`, rồi `bun run test:browser` trên chính bản vừa build. Trên nhánh `main`, nếu cả ba bước đều qua, nó triển khai `dist/`, khi kho đã có hai secret:

| Secret | Giá trị |
| --- | --- |
| `CLOUDFLARE_API_TOKEN` | API token có quyền Account → Cloudflare Pages → Edit |
| `CLOUDFLARE_ACCOUNT_ID` | mã tài khoản (Cloudflare dashboard → Workers & Pages → cột bên phải) |

Lần triển khai đầu tự tạo project Pages (`apparatus-p10node`, hoặc tên trong biến `CLOUDFLARE_PAGES_PROJECT` của kho). Sau đó gắn tên miền một lần: project Pages → Custom domains → `apparatus.p10node.org`. Thiếu secret thì job triển khai kết thúc bằng một cảnh báo chứ không báo lỗi, nên bản fork vẫn chạy được CI.

Đổi tên miền: sửa `SITE_URL` trong `.env`, build lại, rồi gắn tên miền mới ở project Pages. Pages phục vụ ở gốc tên miền, nên giữ `BASE_PATH=/`.

Hai điều cần giữ khi sửa giao diện, để lần vẽ đầu ở trình duyệt khớp với HTML dựng sẵn:

- Đọc tham số URL (`?c=…`, `?q=…`) qua `useUrlParams()` trong `src/lib/hydrated.ts`, không đọc thẳng `location`: lúc dựng sẵn chưa có tham số, nên hook trả rỗng ở lần vẽ đầu rồi mới áp bộ lọc.
- Giao diện sáng / tối và ngôn ngữ đã chọn được áp bằng một đoạn script nhỏ trong `<head>` (`src/boot.ts`) **trước** khi trang hiện ra, nên không chớp. Trạng thái nào chỉ có ở trình duyệt (localStorage, kích thước cửa sổ…) thì đọc bằng `useSyncExternalStore` với giá trị phía máy chủ cố định, như `src/lib/theme.ts`.

**Thêm một trang cấp cao mới** (ngoài dụng cụ, bộ lắp, kiểu nối, vốn tự có) thì phải sửa ba chỗ: route trong `src/App.tsx`, tiêu đề và mô tả trong `src/i18n/meta.ts`, danh sách `ROUTES` trong `scripts/prerender.tsx`. Build báo lỗi nếu một trang trong `ROUTES` không khớp route nào.

## Mô hình: ba tầng

| Tầng | Là gì | Nằm ở |
| --- | --- | --- |
| 1. Dụng cụ | Nhóm, lĩnh vực và danh sách **cổng** (cổ nhám, đầu khấc, cọc đấu, móc treo…) | `src/data/apparatus/` |
| 2. Kiểu nối | Bảng ghép: loại cổng nào ghép với loại cổng nào | `src/data/mates.ts`, `src/data/families.ts` |
| 3. Bộ lắp | Các dụng cụ nối với nhau qua cổng (sơ đồ) | `src/data/setups/` |

Ba tầng này là **cấu trúc thuần, không có chữ**. Mọi chữ hiển thị nằm ở `src/content/<ngôn ngữ>/` và `src/i18n/messages/`, xem mục [Ngôn ngữ](#ngôn-ngữ).

Mọi thứ khác được **suy ra** từ ba tầng này, không ghi tay:

- Danh sách "nối được với" ở trang mỗi dụng cụ và công cụ "hai dụng cụ này nối với nhau thế nào" đều gọi `matePorts()` trong `src/data/mates.ts`.
- Sơ đồ bộ lắp không có tọa độ cho từng chi tiết. Ta chỉ khai "cổng A của chi tiết này cắm vào cổng B của chi tiết kia"; `src/engine/assemble.ts` tự tính vị trí và góc xoay từ các điểm neo (anchor) trên hình.
- Bảng mối nối và danh sách dụng cụ cần chuẩn bị của mỗi bộ lắp đọc từ chính khai báo sơ đồ (`src/engine/validate.ts`).

Một cổng có ba thuộc tính quyết định việc ghép:

- `kind`: loại cổng (28 loại, xem `PortKind` trong `src/data/types.ts`).
- `size`: cỡ, ví dụ `24/29`. Hai cổng đều có cỡ thì cỡ phải bằng nhau.
- `fit`: lớp tương thích, ví dụ `coolant`, `gas`, `test-tube`, `round`, `flat`. Hai cổng đều khai lớp thì lớp phải trùng nhau; cổng không khai lớp là cổng vạn năng. Nhờ vậy nhánh nước của sinh hàn không bị coi là nối được với đầu hút của pipet, và bình cầu đáy tròn không bị coi là đặt được lên kiềng ba chân.

## Cấu trúc thư mục

```
src/
  data/
    types.ts            kiểu dữ liệu của cả ba tầng
    taxonomy.ts         thứ tự lĩnh vực, nhóm, loại cổng, lớp tương thích
    apparatus/          registry dụng cụ: nhóm, lĩnh vực, cổng
    mates.ts            bảng ghép cổng: nguồn sự thật duy nhất
    families.ts         10 kiểu nối: sơ đồ minh họa
    setups/             bộ lắp mẫu: sơ đồ (hóa học; vật lý và sinh học)
  content/
    types.ts            kiểu của các bộ văn bản
    index.ts            NAMES (nạp ngay) và loadProse() (nạp theo ngôn ngữ)
    views.ts            ghép cấu trúc với văn bản (gắn chữ vào sơ đồ)
    parity.ts           so hình dạng hai bản dịch
    en/, vi/            văn bản từng ngôn ngữ (cùng hình dạng)
  i18n/
    locales.ts          danh sách ngôn ngữ, quy ước URL, ghi nhớ lựa chọn
    messages/           chữ giao diện (en.ts là bản tham chiếu kiểu)
    meta.ts             tiêu đề, mô tả, canonical của từng trang
    i18n.ts, context.tsx, routing.tsx   useI18n(), Link / NavLink có gắn ngôn ngữ
  glyphs/               hình vẽ SVG của từng dụng cụ + điểm neo cho từng cổng
  engine/               assemble.ts (dựng sơ đồ), validate.ts (kiểm tra, liệt kê mối nối)
  lib/                  tìm kiếm, suy luận tương thích, giao diện sáng / tối, hydrated.ts
  components/, pages/   giao diện
  styles/               base.css (biến màu), glyph.css (nét vẽ), app.css (bố cục)
  App.tsx               bảng route (dùng chung cho trình duyệt và bước dựng sẵn)
  main.tsx              khởi động: hydrate HTML dựng sẵn, hoặc vẽ mới
  boot.ts               script đầu trang: sáng / tối, ngôn ngữ đã chọn
  site.ts               địa chỉ liên hệ (hiện ở chân trang)
tests/unit/
  integrity.test.ts     kiểm tra cấu trúc
  i18n.test.ts          kiểm tra văn bản của mọi ngôn ngữ
  render.test.tsx       kiểm tra HTML dựng phía máy chủ
tests/browser/
  site.ts               phục vụ dist/ như Cloudflare Pages (tiêu đề, chuyển hướng, 404) + một trình duyệt
  pages.test.ts         mở bản build trong Chrome: mỗi loại trang, CSP, chuyển hướng, 404
scripts/prerender.tsx   dựng sẵn HTML cho mọi trang, sitemap (chạy trong bun run build)
scripts/pages-files.ts  ghi dist/_headers và dist/_redirects cho Cloudflare Pages (chạy trong bun run build)
scripts/pages-dev.ts    bun run pages: chạy dist/ bằng runtime Pages cục bộ
scripts/i18n-parity.ts  so một tệp dịch với tệp gốc khi đang dịch
scripts/shot.sh         chụp ảnh một trang bằng Chrome headless
.github/workflows/ci.yml  kiểm tra, build, test trình duyệt, triển khai lên Cloudflare Pages
.env                    cổng, BASE_PATH, SITE_URL
```

## Ngôn ngữ

Mặc định là tiếng Anh. Ngôn ngữ nằm trong URL, nên liên kết chia sẻ luôn mở đúng ngôn ngữ của người gửi:

| URL | Ngôn ngữ |
| --- | --- |
| `/apparatus/beaker/` | tiếng Anh (mặc định, không có tiền tố) |
| `/vi/apparatus/beaker/` | tiếng Việt |
| `/en/apparatus/beaker/` | chuyển về `/apparatus/beaker/` (mỗi trang chỉ một URL) |

Lựa chọn ở ô EN / VI được ghi nhớ (localStorage) nhưng **chỉ dùng khi mở trang chủ trần** (`/`): script đầu trang chuyển sang `/vi/` trước khi trang hiện ra. Liên kết tới một trang cụ thể luôn giữ ngôn ngữ của liên kết. Trang không tự đoán ngôn ngữ theo trình duyệt. Đổi ngôn ngữ giữ nguyên trang đang xem và bộ lọc trên URL.

Văn bản chia hai phần:

- **Tên** (`content/<mã>/names.ts`): tên dụng cụ, tên gọi khác, nhãn từng cổng, tên bộ lắp, tên kiểu nối. Nạp ngay cho mọi ngôn ngữ (nhỏ), nhờ vậy **tìm kiếm chéo ngôn ngữ** được: gõ "condenser" khi đang xem tiếng Việt, hay "sinh han" khi đang xem tiếng Anh, vẫn ra. Ở tiếng Việt, tên tiếng Anh hiện dưới tên chính như thuật ngữ quốc tế.
- **Văn bản** (`content/<mã>/prose.ts` gom các tệp còn lại): mô tả, cách dùng, bộ lắp, kiểu nối, an toàn. Mỗi ngôn ngữ một chunk riêng, chỉ tải ngôn ngữ đang xem; ô đổi ngôn ngữ tải trước rồi mới chuyển nên không chớp màn hình chờ.

Chữ trên sơ đồ (vai trò bộ phận, ghi chú, ghi chú mối nối) cũng nằm trong văn bản, gắn vào sơ đồ theo `key` bộ phận và theo **thứ tự** ghi chú / mối nối. Thêm, bớt hay đổi thứ tự `notes` hoặc `links` trong một sơ đồ thì phải sửa văn bản ở mọi ngôn ngữ; `tests/unit/i18n.test.ts` báo ngay nếu lệch. Khung hình sơ đồ tính theo độ dài ghi chú nên mỗi ngôn ngữ một khác: đặt ghi chú sao cho chữ dài ra về phía trống (dùng `align: 'end'` hoặc `'middle'` khi bên phải có vật cản), xem ở `/dev/setups/?lang=en` và `?lang=vi`.

**Thêm một ngôn ngữ** (ví dụ `fr`):

1. Thêm `'fr'` vào `LOCALES` và `LOCALE_INFO` trong `src/i18n/locales.ts`.
2. Chép `src/content/en/` thành `src/content/fr/` rồi dịch; đăng ký trong `src/content/index.ts` (`NAMES` và `LOADERS`).
3. Thêm `src/i18n/messages/fr.ts` kiểu `Messages`; đăng ký trong `src/i18n/messages/index.ts`. TypeScript báo khóa thiếu.
4. Trong khi dịch, so từng tệp với bản gốc: `bun scripts/i18n-parity.ts src/content/en/setups.ts src/content/fr/setups.ts`.
5. `bun run check`: các test ngôn ngữ tự chạy cho `fr` (đủ tên, đủ nhãn cổng, cùng hình dạng với bản tiếng Anh, ghi chú khớp sơ đồ, tên không trùng).

## Thêm một dụng cụ

1. **Registry** — thêm vào tệp nhóm tương ứng trong `src/data/apparatus/`:

   ```ts
   'my-flask': {
     domains: ['chemistry'],
     category: 'container',
     ports: [p('neck', 'joint-socket', J24), p('base', 'base', { fit: 'flat' })],
   },
   ```

2. **Hình** — thêm glyph cùng id trong `src/glyphs/`. Mỗi cổng phải có một anchor cùng tên: `{ x, y, dir }`, với `dir` là hướng cổng quay ra (0 = phải, 90 = xuống, 180 = trái, −90 = lên). Dùng các lớp nét có sẵn trong `glyph.css` (`gl` thủy tinh, `mt` kim loại, `rb` cao su…) để hình đồng bộ ở cả nền sáng lẫn nền tối.

3. **Tên** — ở mọi ngôn ngữ, thêm vào `src/content/<mã>/names.ts`: tên, tên gọi khác, nhãn cho từng cổng (`ports: { neck: '…', base: '…' }`).

4. **Nội dung** — ở mọi ngôn ngữ, thêm mục cùng id vào một tệp trong `src/content/<mã>/apparatus/`: mô tả, công dụng, cách dùng, biến thể, cách thay thế, lưu ý, mẹo, thông số, dụng cụ hay đi cùng.

5. Chạy `bun run check`. Bộ kiểm tra sẽ báo nếu thiếu hình, thiếu anchor, thiếu tên hay nhãn cổng ở một ngôn ngữ, thiếu nội dung, hoặc `pairsWith` trỏ tới id không tồn tại.

Xem hình ở `/dev/glyphs/?ids=my-flask` (hiện cả các điểm neo).

## Thêm một bộ lắp

Thêm một mục `SetupDef` trong `src/data/setups/`, tên trong `names.ts` và chữ (mục đích, nguyên lý, cách lắp, cách làm, vai trò bộ phận, ghi chú) trong `src/content/<mã>/setups.ts` ở mọi ngôn ngữ. Phần sơ đồ:

```ts
diagram: {
  bench: 400,                                   // mặt bàn ở y = 400
  parts: [
    { key: 'stand', apparatus: 'retort-stand', at: [100, 70] },                       // chi tiết gốc: đặt theo tọa độ
    { key: 'flask', apparatus: 'round-bottom-flask', at: [140, 200] },
    { key: 'cond', apparatus: 'allihn-condenser', attach: { port: 'bottom', to: 'flask.neck' } }, // cắm cổng vào cổng
  ],
  links: [
    { kind: 'clamp', from: 'stand.rod', to: 'flask.grip' },                           // mối nối mềm: kẹp, ống, dây, dây treo
    { kind: 'hose', from: 'cond.water-in', to: { at: [60, 380], dir: 180 } },
  ],
},
```

- `attach` có thêm `gap` (lùi ra / đẩy vào dọc trục cổng), `slide` (trượt ngang, dùng cho ray), `turn` (xoay thêm).
- `props` truyền trạng thái cho hình: `level`, `tone` (màu chất lỏng), `on`, `variant`.
- Xem sơ đồ và lỗi kiểm tra ở `/dev/setups/?ids=<id>`.

Bộ kiểm tra từ chối sơ đồ ghép sai loại cổng, sai cỡ khớp, sai lớp tương thích, hoặc dùng dụng cụ không có trong registry.

## Kiểm tra

`bun run test` chạy 85 phép kiểm tra trên dữ liệu thật (`tests/unit/`):

- cấu trúc: mọi dụng cụ có hình và anchor; bảng ghép đối xứng; mọi sơ đồ bộ lắp và sơ đồ minh họa hợp lệ;
- từng ngôn ngữ: đủ tên và nhãn cổng, tên không trùng, đủ nội dung, ghi chú khớp sơ đồ, khung sơ đồ vừa phải, bản dịch cùng hình dạng với bản tiếng Anh, không sót chữ tiếng Việt trong bản tiếng Anh;
- URL theo ngôn ngữ (có `/` cuối, giữ `?` và `#`), tìm kiếm không phân biệt dấu và chéo ngôn ngữ;
- HTML dựng phía máy chủ: đúng ngôn ngữ, liên kết đúng tiền tố ngôn ngữ và `BASE_PATH`, ghi chú sơ đồ có mặt, địa chỉ liên hệ ở chân trang, trang không tìm thấy, tiêu đề và mô tả từng trang.

`bun run build` cũng là một phép kiểm tra: bước dựng sẵn dừng với lỗi nếu một trang ném lỗi khi vẽ hoặc không khớp route nào.

`bun run test:browser` (`tests/browser/`, chạy sau `bun run build`) mở bản build trong Chrome, qua một máy chủ gửi đúng các tiêu đề của `dist/_headers` và áp các luật của `dist/_redirects`:

- mỗi loại trang, ở mỗi ngôn ngữ: không lỗi và không cảnh báo nào ở console (CSP không chặn gì, React nhận HTML dựng sẵn mà không lệch), đúng `lang`, một `h1`, không tràn ngang;
- script đầu trang chạy được dưới CSP: nền tối theo máy, ghi nhớ lựa chọn, mở trang chủ trần thì sang ngôn ngữ đã chọn;
- chuyển trang trong ứng dụng không tải lại; đổi ngôn ngữ nạp được văn bản của ngôn ngữ mới;
- địa chỉ lạ trả mã 404 thật; thiếu `/` cuối và tiền tố `/en` được chuyển về địa chỉ chuẩn; có `sitemap.xml`, `robots.txt`.

Trình duyệt là Chrome cài sẵn trên máy; máy không có Chrome thì dùng Chromium của Playwright (`bunx playwright-core install chromium`); biến `CHROME_PATH` chỉ tới một trình duyệt khác. Bộ này cần bản build với `BASE_PATH=/`.

## Giới hạn hiện tại

- **Tương thích ở mức loại dụng cụ, chưa ở mức kích thước.** Atlas biết "bình cầu 24/29 nhận côn 24/29" và "kẹp ống nghiệm chỉ kẹp ống nghiệm", nhưng chưa biết ống cao su đường kính trong 8 mm có vừa đầu khấc 10 mm hay không. Muốn tới mức đó cần mô hình hóa từng cỡ sản phẩm.
- **Nội dung cần người có chuyên môn rà lại** trước khi dùng làm tài liệu giảng dạy. Phần chữ được soạn với sự hỗ trợ của AI và mới được soát theo mẫu, chưa soát từng dòng; các con số là giá trị điển hình, không thay cho thông số của nhà sản xuất. Bản tiếng Anh được dịch từ bản tiếng Việt bằng AI, kiểm tra tự động về hình dạng và chữ sót, nhưng chưa có người bản ngữ đọc lại.
- **Gói tải lần đầu** khoảng 150 kB (gzip) cho mã và tên, cộng khoảng 130 kB văn bản của ngôn ngữ đang xem; hình vẽ của cả 141 dụng cụ nằm trong gói chính, chưa tách theo trang (Vite cảnh báo gói trên 500 kB khi build). HTML dựng sẵn đến trước nên trang đọc được ngay, nhưng phải tải xong gói thì mới bấm lọc, đổi ngôn ngữ được.
- **Trang kiểu nối nặng nhất**: `/connections/` khoảng 300 kB HTML (≈ 47 kB gzip), vì chứa sẵn hình thu nhỏ của mọi cặp nối.
- Chưa có: trình lắp ghép kéo thả, bản in phiếu chuẩn bị thí nghiệm, dữ liệu kích cỡ cho từng dụng cụ.

Trang này là tài liệu tham khảo, không thay thế nội quy phòng thí nghiệm, phiếu an toàn hóa chất (SDS) và sự giám sát của người có chuyên môn.

## Liên hệ

Thấy chỗ sai hoặc muốn góp ý: [oss@p10node.org](mailto:oss@p10node.org).

Trang lấy địa chỉ này từ [src/site.ts](src/site.ts) để hiện ở chân mọi trang. Đổi địa chỉ thì sửa ở đó, ở mục này và ở [.github/ISSUE_TEMPLATE/config.yml](.github/ISSUE_TEMPLATE/config.yml).
