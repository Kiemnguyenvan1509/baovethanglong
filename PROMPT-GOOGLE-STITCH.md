# PROMPT THIẾT KẾ GIAO DIỆN – GOOGLE STITCH

> ⚠️ **Lưu ý (15/12/2026):** website đã đổi sang bộ màu **đỏ `#D71920` – đen `#0E0E10` – trắng** theo logo Thăng Long Security. Màu navy/gold trong các prompt dưới đây là bản cũ; khi dùng lại, thay theo bảng màu trong [PROMPT-STITCH-ADMIN.md](PROMPT-STITCH-ADMIN.md). Prompt cho trang quản trị nằm ở file đó.

**Cách dùng**
1. Vào https://stitch.withgoogle.com, chọn chế độ **Experimental / Gemini Pro** (cho chất lượng cao hơn) và chọn **Web**.
2. Dán **Prompt 1** để tạo hệ thống thiết kế và trang chủ. Prompt này yêu cầu **2 màn hình cùng lúc: desktop 1440px và mobile 390px**.
3. Khi đã ưng trang chủ, dán lần lượt **Prompt 2 → 8** trong cùng project. Mỗi prompt đều tạo bản desktop **và** bản mobile của trang đó.
4. Nếu Stitch chỉ trả về bản desktop, dán thêm câu: `Now generate the mobile version (390px) of this screen following the RESPONSIVE RULES.`
5. Sau cùng dùng **Prompt 9** để tạo bản tablet và kiểm tra lại tính đồng bộ giữa các kích thước.
6. Thay `#PRIMARY` và `#ACCENT` bằng mã màu lấy từ logo. Nếu chưa có logo, giữ màu gợi ý: navy `#0B1F3A` + gold `#C9A227`.

**Ba kích thước màn hình cần có**

| Thiết bị | Chiều rộng | Lưới |
|---|---|---|
| Desktop | 1440px (nội dung tối đa 1200px) | 12 cột |
| Tablet | 768px | 8 cột |
| Điện thoại | 390px (kiểm tra thêm ở 360px) | 4 cột, lề 16–20px |

> Prompt viết bằng tiếng Anh vì Stitch hiểu tiếng Anh chính xác hơn. Toàn bộ chữ trên giao diện vẫn yêu cầu bằng **tiếng Việt**.
> Stitch thường làm tốt hơn khi mỗi lần chỉ yêu cầu 1–2 màn hình. Không nên dán tất cả cùng lúc.

---

## Prompt 1 – Hệ thống thiết kế + Trang chủ (desktop + mobile)

```
Design a modern, youthful yet luxurious, highly usable, FULLY RESPONSIVE website. Generate TWO screens of the homepage: Desktop (1440px wide) and Mobile (390px wide), sharing one consistent design system. The website is for "Bảo Vệ Thăng Long" – a licensed professional security guard company in Ho Chi Minh City, Vietnam, with 15+ years of experience and 2,000+ trained guards. ALL on-screen text must be in Vietnamese.

BRAND & MOOD
- Feeling: trustworthy, premium, disciplined, but fresh and modern – not old-fashioned or military-heavy. Think premium consulting firm meets modern tech brand.
- Colors: primary deep navy #PRIMARY (default #0B1F3A), accent luxurious gold #ACCENT (default #C9A227) used sparingly for CTAs, icons, thin dividers and highlights; neutrals white #FFFFFF, off-white #F7F8FA, slate gray #5B6576 for body text, near-black #0E1116 for headings. Dark navy sections alternate with light sections for rhythm.
- Typography: "Be Vietnam Pro" for everything (full Vietnamese diacritics support). Headings bold/semibold with tight letter-spacing, large sizes (H1 56–64px), body 16–18px, line-height 1.6.
- Style: generous white space, 12-column grid, rounded corners 12–16px, soft layered shadows, subtle glassmorphism on cards over dark/photo backgrounds, thin gold line accents, outline icons (Lucide style), real photos of uniformed Vietnamese security guards (not cartoon, not stock-looking foreigners). Subtle micro-interactions: hover lift on cards, underline animation on links.
- Usability: clear visual hierarchy, max 2 CTAs per section, big tap/click targets (min 44px), high contrast (WCAG AA), phone number always visible.

PAGE STRUCTURE (top to bottom)
1. Top bar (thin, navy): "Hotline: 098 116 5566 · 0968 220 009", "thanglong.gpcn.bca@gmail.com", "Phục vụ 24/7", Facebook & Zalo icons on the right.
2. Sticky header (white, becomes slightly translucent with blur on scroll): logo "BẢO VỆ THĂNG LONG – SECURITY SERVICES" on the left; menu: Trang chủ, Giới thiệu, Dịch vụ (with dropdown arrow), Dự án, Tuyển dụng, Tin tức, Liên hệ; on the right a phone icon with "098 116 5566" and a gold filled button "Nhận báo giá".
3. Hero (full-width, dark navy overlay on a photo of a professional guard team in front of a modern building): small gold badge "Được Bộ Công An cấp phép · Giấy xác nhận ANTT số 85/GXN"; H1 "Lá chắn vững chắc cho doanh nghiệp của bạn"; subtext "Dịch vụ bảo vệ chuyên nghiệp tại TP.HCM – hơn 15 năm kinh nghiệm, 2.000+ nhân sự được đào tạo bài bản."; two buttons: gold "Nhận báo giá miễn phí" and outline white "Gọi ngay 098 116 5566". On the right side, a floating glassmorphism quick-quote card: title "Báo giá nhanh trong 30 phút", fields Họ tên, Số điện thoại, select "Dịch vụ quan tâm", button "Gửi yêu cầu".
4. Commitment strip (overlapping the bottom of the hero, white card with 4 columns, gold icons): "Có mặt trong 15 phút", "Phục vụ 24/7 kể cả ngày lễ", "Bàn giao nhân sự 24–48h", "Bảo mật thông tin tuyệt đối".
5. Services section: eyebrow "DỊCH VỤ CỦA CHÚNG TÔI", heading "Giải pháp an ninh toàn diện", 6 cards in a 3x2 grid, each with an image, gold outline icon, title, 2-line description and "Xem chi tiết →": Bảo vệ mục tiêu cố định; Bảo vệ sự kiện; Áp tải hàng hóa; Bảo vệ ngân hàng; Bảo vệ yếu nhân – VIP; Đào tạo nghiệp vụ bảo vệ.
6. Stats band (dark navy with subtle gold pattern): 4 big numbers in gold: "15+ Năm kinh nghiệm", "2.000+ Nhân sự", "1.000+ Khách hàng", "98% Khách hàng hài lòng".
7. Why choose us (split layout: large photo with a floating gold-bordered badge "ISO 9001" on the left; on the right 4 items with icons): "Được Bộ Công An cấp phép", "Đào tạo bài bản – chuẩn nghiệp vụ", "Bảo hiểm trách nhiệm nghề nghiệp", "Giám sát & kiểm tra đột xuất 24/7". Slogan line: "Đạo đức – Sức khỏe – Chuyên nghiệp".
8. Process: "Quy trình làm việc" – horizontal 4-step timeline with numbered gold circles connected by a thin line: 01 Tiếp nhận yêu cầu → 02 Khảo sát miễn phí → 03 Đề xuất phương án & báo giá → 04 Triển khai & giám sát.
9. Featured projects: "Dự án tiêu biểu" – 3 large image cards with category tag (Nhà máy / Sự kiện / Khách sạn), title, location, "12 bảo vệ · 24/7".
10. Client logos: "Khách hàng tin tưởng chúng tôi" – single row of 6 grayscale logos that turn color on hover.
11. Testimonials: carousel of cards with quote, 5 gold stars, avatar, name, position, company.
12. Licenses: "Pháp lý & chứng nhận" – 4 document thumbnails (Giấy xác nhận ANTT, Đăng ký kinh doanh, Bảo hiểm trách nhiệm, ISO 9001) with zoom icon.
13. Latest news: "Tin tức mới nhất" – 3 article cards (image, category tag, date, title, excerpt) + link "Xem tất cả tin tức →".
14. CTA band (gold gradient to navy): heading "Cần phương án bảo vệ cho doanh nghiệp?" subtext "Khảo sát và báo giá miễn phí – phản hồi trong 30 phút." buttons "Nhận báo giá" and "Chat Zalo".
15. Footer (dark navy, 4 columns): company legal name, address "160/7/10 Đường số 4, P. An Hội Đông, TP.HCM", license number, hotline, email; Dịch vụ links; Liên kết nhanh (Giới thiệu, Dự án, Tuyển dụng, Tin tức, Liên hệ, Chính sách bảo mật); small embedded map. Bottom bar "© 2026 Bảo Vệ Thăng Long. All rights reserved."
16. Floating action buttons fixed at bottom-right: green phone, blue Zalo, and a "back to top" button.

RESPONSIVE RULES (apply to this and every future screen)
- Breakpoints: desktop 1440px (content max-width 1200px, 12 columns), tablet 768px (8 columns), mobile 390px (4 columns, 16–20px side padding). Mobile-first thinking: the mobile layout must feel designed, not just squeezed.
- Typography scale on mobile: H1 32–36px, H2 24–28px, H3 18–20px, body 16px (never smaller than 14px for any text), line-height 1.6.
- Spacing on mobile: section vertical padding 48–64px (desktop 96–120px), card gap 16px.
- Touch: every button/link/input at least 48px tall, at least 8px apart; primary buttons full width on mobile.
- Header on mobile: top bar hidden; 64px sticky header with logo left, phone icon button and hamburger icon right. Hamburger opens a full-screen navy drawer: large menu items, "Dịch vụ" as an accordion listing the 6 services, hotline and Zalo buttons, and a full-width gold "Nhận báo giá" button at the bottom.
- Fixed bottom action bar on mobile (replaces the floating buttons): 3 equal buttons "Gọi ngay" (phone icon), "Zalo", "Báo giá" (gold, highlighted), 64px tall, safe-area padding for iPhone.
- Mobile homepage adaptations:
  • Hero: photo crops to show guards' faces, text stacked, both CTAs full width; the quick-quote glass card moves BELOW the hero as a solid white card.
  • Commitment strip: 2x2 grid of compact items.
  • Services: horizontal swipe carousel of cards (peek of next card visible, dot indicators) OR 1-column list with small icon cards.
  • Stats: 2x2 grid.
  • Why choose us: image on top, items stacked below.
  • Process: vertical timeline instead of horizontal.
  • Projects, testimonials, news: horizontal swipe carousels.
  • Client logos: auto-scrolling marquee, 3 visible.
  • Licenses: 2x2 grid.
  • Footer: columns become accordions; map full width; extra bottom padding so content is not hidden behind the action bar.
- Tablet: 2-column grids, hamburger menu, hero form below the hero text.
- Images: no text baked into images; important subjects centered so crops work on every size.
```

---

## Prompt 2 – Trang chi tiết dịch vụ

```
Using the exact same design system (colors, typography, header, footer, components) as the homepage, design the desktop service detail page "Bảo vệ mục tiêu cố định". All text in Vietnamese.

Sections:
1. Compact hero with photo background and navy overlay, breadcrumb "Trang chủ / Dịch vụ / Bảo vệ mục tiêu cố định", H1, one-line intro, gold button "Nhận báo giá dịch vụ này".
2. Two-column layout: left (8 cols) long-form content; right (4 cols) sticky sidebar card with quick quote form (Họ tên, SĐT, Số chốt cần bảo vệ, button "Gửi yêu cầu"), hotline box, and list of other services.
3. Content blocks in the left column: "Đối tượng phục vụ" as icon chips (Nhà máy, Kho xưởng, Tòa nhà văn phòng, Trường học, Bệnh viện, Công trình); "Phạm vi công việc" checklist with gold check icons; "Quy trình triển khai" vertical timeline; "Trang thiết bị" icon grid (Bộ đàm, Đèn pin, Gậy cao su, Máy chấm tuần tra, Camera); "Tiêu chuẩn nhân sự" stat cards; "Chi phí phụ thuộc vào" 4 factor cards (Số chốt, Số ca/ngày, Khu vực, Thời hạn hợp đồng).
4. Photo gallery strip of real deployments.
5. FAQ accordion "Câu hỏi thường gặp" with 5 questions.
6. Related projects (3 cards) and CTA band.

Also generate the MOBILE version (390px) following the RESPONSIVE RULES: compact hero with breadcrumb shortened to "← Dịch vụ"; the sticky sidebar disappears and its quick-quote form becomes a card placed after the "Phạm vi công việc" block; "Đối tượng phục vụ" chips wrap into 2 columns; equipment grid 2 columns; gallery becomes a swipe carousel; FAQ accordion full width; fixed bottom action bar visible.
```

---

## Prompt 3 – Trang Báo giá (form nhiều bước)

```
Same design system. Design a desktop "Yêu cầu khảo sát & báo giá" page with a clean, friendly multi-step form that feels effortless. All text in Vietnamese.

- Left side (5 cols): navy panel with heading "Nhận báo giá miễn phí trong 30 phút", 3 benefit bullets with gold icons, hotline card, trust badges (Cấp phép Bộ Công An, ISO 9001, 15+ năm).
- Right side (7 cols): white card with a progress stepper (1 Dịch vụ – 2 Thông tin mục tiêu – 3 Liên hệ).
  Show step 1 active: 6 large selectable service tiles with icon and title (selected tile has gold border and check mark).
  Also show step 2 preview below in a second frame: fields Loại hình mục tiêu (select), Địa chỉ / Khu vực, Số chốt bảo vệ (stepper - / +), Số ca mỗi ngày (segmented control 1 ca / 2 ca / 3 ca), Ngày bắt đầu (date picker), Thời hạn hợp đồng (select), Ghi chú (textarea).
  Buttons: "Quay lại" (ghost) and "Tiếp tục" (gold).
- Step 3 frame: Họ tên, Công ty, Số điện thoại, Email, preferred contact chips (Gọi điện / Zalo / Email), consent checkbox "Tôi đồng ý với Chính sách bảo mật", button "Gửi yêu cầu báo giá".
- Also design the success state: large gold check icon, "Cảm ơn bạn! Chúng tôi sẽ liên hệ trong vòng 30 phút.", buttons "Về trang chủ" and "Chat Zalo ngay".
Inline validation states (error in red with helper text), large inputs (48px height), clear labels above fields.

Also generate the MOBILE versions (390px) of step 1, step 2, step 3 and the success state, following the RESPONSIVE RULES: the navy benefits panel shrinks to a short header strip (title + "Phản hồi trong 30 phút" + 3 small trust badges in one row); compact progress bar "Bước 1/3" at the top; service tiles in a 2-column grid; one field per row; phone field uses numeric keyboard; segmented controls and the +/- stepper at least 48px tall; "Quay lại" and "Tiếp tục" in a sticky bottom bar (this replaces the global action bar on this page); success state centered with full-width buttons.
```

---

## Prompt 4 – Trang Tuyển dụng + Chi tiết vị trí

```
Same design system, but slightly more energetic and youthful for job seekers. All text in Vietnamese. Design 2 desktop screens.

Screen A – "Tuyển dụng":
1. Hero: photo of smiling young uniformed guards, H1 "Gia nhập đội ngũ Bảo Vệ Thăng Long", subtext about stable income and training, button "Xem vị trí đang tuyển".
2. Benefits grid (6 cards with icons): Lương cạnh tranh, Thưởng hiệu suất, BHXH – BHYT đầy đủ, Bảo hiểm tai nạn 24/7, Đào tạo có chứng chỉ, Lộ trình thăng tiến.
3. Job list with filter bar (Khu vực, Loại hình: Chính thức / Thời vụ / Sự kiện, search box). Job cards: title "Nhân viên bảo vệ nhà máy", location tag, salary "8 – 10 triệu/tháng" in gold, type badge, deadline, button "Ứng tuyển".
4. Recruitment process 4 steps and an "Đăng ký nhận việc" short form for when no job fits.

Screen B – Job detail: breadcrumb, title, info chips (Khu vực, Mức lương, Số lượng, Hạn nộp), sections Mô tả công việc / Yêu cầu / Quyền lợi; sticky right card "Ứng tuyển nhanh" with fields Họ tên, Năm sinh, Số điện thoại, Khu vực mong muốn, file upload drop zone "Tải CV hoặc chụp ảnh CV (PDF, DOC, JPG – tối đa 5MB)", consent checkbox, button "Nộp hồ sơ".

Also generate the MOBILE versions (390px) of Screen A and Screen B following the RESPONSIVE RULES (most job seekers use phones, so this is the priority): benefits as a 2-column grid of small cards; filters collapse into a "Bộ lọc" button opening a bottom sheet, search box stays visible; job cards full width with salary in gold and "Ứng tuyển" button full width; on the job detail page, info chips wrap in 2 columns, content sections use accordions, and a sticky bottom bar "Ứng tuyển ngay" opens the application form as a full-screen bottom sheet; the upload area offers two big buttons "Chụp ảnh CV" (camera) and "Chọn file".
```

---

## Prompt 5 – Trang Giới thiệu

```
Same design system. Desktop "Giới thiệu" page in Vietnamese:
1. Hero with H1 "Hơn 15 năm xây dựng niềm tin" and a short story paragraph.
2. Split section "Về chúng tôi" with image collage and text.
3. Mission / Vision / Core values as 3 elegant cards; core values "Đạo đức – Sức khỏe – Chuyên nghiệp" highlighted in gold.
4. Milestone timeline (horizontal, years with gold dots).
5. Stats band (same as homepage).
6. Leadership team: 4 portrait cards with name and title.
7. Legal documents gallery (license scans with lightbox) and a button "Tải hồ sơ năng lực (PDF)".
8. CTA band.

Also generate the MOBILE version (390px) following the RESPONSIVE RULES: image collage becomes a single image; mission/vision/values cards stacked; milestone timeline becomes vertical; leadership as a swipe carousel; legal documents 2x2 grid with full-screen lightbox; "Tải hồ sơ năng lực (PDF)" full-width button.
```

---

## Prompt 6 – Dự án & Thư viện ảnh

```
Same design system. Two desktop screens in Vietnamese.
Screen A "Dự án tiêu biểu": filter tabs (Tất cả, Nhà máy, Tòa nhà, Sự kiện, Ngân hàng, Khách sạn, VIP), masonry grid of project cards with image, category tag, title, location and "số bảo vệ" info; hover shows gold overlay with "Xem dự án".
Screen B "Chi tiết dự án": large hero image, project info bar (Khách hàng, Địa điểm, Quy mô, Thời gian, Dịch vụ), sections "Thách thức", "Giải pháp", "Kết quả" with metrics, photo gallery with lightbox, testimonial quote from the client, related projects.

Also generate the MOBILE versions (390px) of both screens following the RESPONSIVE RULES: filter tabs become a horizontally scrollable chip row; project grid becomes 1 column (no hover – show title and tag directly on the card); project info bar becomes a 2x2 grid; gallery opens a full-screen swipeable lightbox; related projects as a swipe carousel.
```

---

## Prompt 7 – Tin tức (danh sách + bài viết)

```
Same design system. Two desktop screens in Vietnamese.
Screen A "Tin tức & Kiến thức": featured large article at top, category tabs (Tất cả, Tin công ty, Kiến thức an ninh, Tuyển dụng), 3-column article grid with image, tag, date, reading time, title, excerpt; right sidebar with search, popular posts, and a quote CTA card; pagination.
Screen B article detail: comfortable reading width (720px), breadcrumb, title, author + date + reading time, cover image, sticky table of contents on the left, rich content (H2, lists, quote block with gold left border, image with caption), share buttons, author box, related articles, inline CTA card "Cần tư vấn bảo vệ? Gọi 098 116 5566".

Also generate the MOBILE versions (390px) of both screens following the RESPONSIVE RULES: category tabs become a scrollable chip row; article list 1 column with image on top; sidebar moves below the list (search icon moves into the header); on the article page body text 17px with 16px side padding, the table of contents becomes a collapsible "Mục lục" box under the title, images full bleed, share buttons in a row at the end; simple numbered pagination "‹ 1 2 3 ›".
```

---

## Prompt 8 – Liên hệ

```
Same design system. Desktop "Liên hệ" page in Vietnamese: hero with H1 "Liên hệ với chúng tôi"; 3 contact cards (Hotline 24/7 with both numbers, Email, Địa chỉ văn phòng) with gold icons and one-click actions (Gọi, Gửi email, Chỉ đường); two-column section with a contact form on the left (Họ tên, SĐT, Email, Dịch vụ quan tâm, Nội dung, consent, button "Gửi tin nhắn") and a large rounded Google Map on the right; working hours "Phục vụ 24/7, kể cả ngày lễ"; Zalo and Facebook buttons.

Also generate the MOBILE version (390px) following the RESPONSIVE RULES: 3 contact cards stacked, each fully tappable (tap to call, tap to email, tap to open Google Maps directions); each hotline number is its own large call button; form one field per row with full-width submit button; map full width, 240px tall, placed after the form.
```

---

## Prompt 9 – Bản tablet + kiểm tra đồng bộ responsive

```
Generate TABLET versions (768px wide) of the Homepage, the Service detail page and the Tuyển dụng page, using the same design system and RESPONSIVE RULES:
- Hamburger menu (same full-screen drawer as mobile), but keep the phone number and "Nhận báo giá" button visible in the header.
- 2-column grids for services, projects, news and benefits; stats in a 4-column row.
- Hero text full width with the quick-quote card below it in 2 columns (fields side by side).
- Service detail: sidebar moves below the content as a 2-column block (quote form + other services).
- No fixed bottom action bar on tablet; show floating phone and Zalo buttons at bottom-right instead.

Then review ALL screens (desktop, tablet, mobile) and make them consistent: same header/footer behaviour, same button styles and sizes, same spacing scale, same icon set, same colors. Fix any text that is too small on mobile, any element narrower than 48px to tap, and any horizontal overflow at 360px width.
```

### Mobile – các mẫu thành phần dùng chung (dán riêng nếu cần)

```
Create a mobile (390px) component sheet for this design system: header (default and scrolled), full-screen navigation drawer with "Dịch vụ" accordion open, fixed bottom action bar (Gọi ngay / Zalo / Báo giá), primary/secondary/ghost buttons full width, text input / select / textarea in default, focus, error and disabled states, service card, project card, news card, testimonial card, job card, accordion item, bottom sheet, toast "Đã gửi thành công", and the footer accordion.
```

---

## Prompt chỉnh sửa nhanh (dùng khi cần)

- Tăng độ sang trọng: `Make it feel more premium: more white space, thinner gold lines, larger headings, fewer colors, softer shadows, more elegant photography.`
- Trẻ trung hơn: `Make it feel younger and more dynamic: add subtle gradients, slightly rounder corners, bolder section headings, small playful micro-interactions, but keep the navy + gold luxury.`
- Dễ dùng hơn: `Improve usability: stronger contrast, bigger buttons, clearer labels, reduce text per section, make the main CTA "Nhận báo giá" always visible.`
- Đổi màu theo logo: `Replace the primary color with #XXXXXX and accent with #YYYYYY across all screens, keep everything else.`
- Chế độ tối: `Create a dark mode variant of this screen using navy #0B1F3A background and gold accents.`

---

## Lưu ý sau khi Stitch tạo xong

- Số liệu (15+, 2.000+, 1.000+, 98%), tên khách hàng, lời chứng thực và mức lương trong prompt chỉ là **dữ liệu mẫu**. Thay bằng số liệu thật trước khi ra mắt.
- Ảnh do Stitch tạo chỉ để minh họa. Bản chính thức nên dùng ảnh thật của đội ngũ.
- Dùng **Export → Figma** để tinh chỉnh, hoặc **Export code (HTML/Tailwind)** để tham khảo khi dựng bằng Next.js theo [KE-HOACH-THIET-KE-WEBSITE.md](KE-HOACH-THIET-KE-WEBSITE.md).
