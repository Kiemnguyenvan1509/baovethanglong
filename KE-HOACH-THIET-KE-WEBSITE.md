# KẾ HOẠCH THIẾT KẾ WEBSITE – BẢO VỆ THĂNG LONG

> Tên miền dự kiến: **baovethanglong.com** · Ngày lập: 15/12/2026
> Website tham khảo nội dung: https://dvbaove.com. Đây là dự án mới: không chuyển dữ liệu và không redirect từ site cũ.

---

## 1. Tóm tắt thông tin doanh nghiệp (từ dvbaove.com)

| Hạng mục | Nội dung |
|---|---|
| Tên thương hiệu | Bảo Vệ Thăng Long – "SECURITY SERVICES" |
| Tên pháp lý | ⚠️ Chưa thống nhất: "Công ty TNHH Dịch vụ Bảo vệ & Vệ sĩ Thăng Long" hay "Công ty CP Dịch vụ Bảo vệ Thăng Long" |
| Khẩu hiệu | "Đạo đức – Sức khỏe – Chuyên nghiệp"; "Ngày an toàn – Đêm an toàn"; "Lá chắn vàng của bạn" |
| Kinh nghiệm | Hơn 15 năm |
| Giấy phép | Giấy xác nhận đủ điều kiện ANTT số 85/GXN (C06 – Bộ Công an); GCN ĐKKD; bảo hiểm trách nhiệm nghề nghiệp; ISO 9001:2008 (bản cũ, cần kiểm tra hiệu lực) |
| Quy mô | Hơn 2.000 nhân sự, "hàng nghìn khách hàng" |
| Địa chỉ | 160/7/10 Đường số 4, P. An Hội Đông, TP.HCM (chỉ 1 địa chỉ) |
| Hotline / Zalo | 098 116 5566 (chính) · 0968 220 009 |
| Email | thanglong.gpcn.bca@gmail.com |
| Mạng xã hội | facebook.com/baovethanglongTPHCM, Zalo |
| Cam kết | Phục vụ 24/7, phản hồi trong 30 phút, có mặt trong 15 phút, bàn giao nhân sự trong 24–48h, khảo sát và báo giá miễn phí |

**6 dịch vụ chính**
1. Bảo vệ mục tiêu cố định: nhà máy, kho xưởng, tòa nhà, văn phòng, trường học, bệnh viện, công trình.
2. Bảo vệ sự kiện: hội nghị, khai trương, triển lãm, liveshow, hội chợ.
3. Áp tải hàng hóa: theo chuyến, theo ngày, theo tuyến cố định.
4. Bảo vệ ngân hàng: phòng giao dịch, tổ chức tài chính, ATM.
5. Bảo vệ yếu nhân – VIP: vệ sĩ cho doanh nhân, nghệ sĩ, khách VIP (tính theo giờ hoặc ngày).
6. Đào tạo nghiệp vụ bảo vệ: tác phong, tuần tra, xử lý tình huống, PCCC, sơ cấp cứu.

**Khách hàng và dự án được nhắc tới:** AIRO (sự kiện ra mắt), Nhà máy Thái Tuấn (khảo sát), khách sạn 5 sao, trung tâm thương mại, tòa nhà văn phòng.

### Những điểm yếu của site cũ cần khắc phục
- Tên pháp lý và tên thương hiệu không thống nhất (TNHH / CP / "Việt Thăng Long").
- Bộ đếm số liệu hiển thị "0+" và "0%", làm giảm uy tín.
- Logo khách hàng là ảnh mẫu của theme, bị lặp lại; lời chứng thực không kiểm chứng được.
- Thông tin mâu thuẫn: "khắp Việt Nam" nhưng chỉ có 1 địa chỉ; phản hồi "30 phút" nhưng có trang ghi "24h".
- Link hỏng: "Tin tức" ở footer và nút "Xem tất cả" trỏ sai trang.
- Nội dung các trang dịch vụ lặp lại nhiều (dễ bị coi là nội dung mỏng).
- Tin tức không cập nhật từ 07/2026; trang tuyển dụng trống.
- Tên file ảnh có dấu và khoảng trắng; alt ảnh trống hoặc nhồi từ khóa.
- Không có bản đồ, không có schema LocalBusiness, email dùng Gmail.

---

## 2. Mục tiêu website

1. **Tạo lead:** tăng số yêu cầu khảo sát và báo giá qua form, gọi điện, Zalo. Mục tiêu đo được: tỷ lệ chuyển đổi ≥ 3% lượt truy cập trang dịch vụ.
2. **Uy tín:** trình bày giấy phép, số liệu thật, khách hàng thật, quy trình rõ ràng.
3. **SEO địa phương:** lên top Google cho các từ khóa như "dịch vụ bảo vệ TP.HCM", "bảo vệ nhà máy Bình Dương", "vệ sĩ VIP TP.HCM".
4. **Tuyển dụng:** thu hút nhân viên bảo vệ qua trang tuyển dụng có vị trí cụ thể và nộp CV online.
5. **Tự quản trị:** nhân viên không biết code vẫn đăng bài, sửa dịch vụ, xử lý lead và CV được.

**Đối tượng người dùng**
- Quản lý hành chính, mua hàng của nhà máy, khu công nghiệp, tòa nhà, trường học, bệnh viện (B2B, chủ yếu xem trên desktop).
- Ban tổ chức sự kiện, chủ doanh nghiệp, người nổi tiếng cần vệ sĩ (thường xem trên mobile, cần gọi ngay).
- Ứng viên bảo vệ (gần như 100% mobile, ưu tiên form ngắn, nộp bằng điện thoại).

---

## 3. Công nghệ đã chốt

| Thành phần | Lựa chọn | Ghi chú |
|---|---|---|
| Framework | **Next.js 15+ (App Router, TypeScript)** | SSG/ISR cho trang nội dung, Server Actions cho form |
| CMS | **Payload CMS 3** | Chạy chung trong app Next.js: một codebase, một server. Admin tại `/admin` |
| Database | **PostgreSQL 16** | Adapter `@payloadcms/db-postgres`, migration bằng Payload |
| Giao diện | Tailwind CSS 4 + shadcn/ui | Bộ màu lấy theo logo hiện có |
| Lưu file | Ổ đĩa VPS (có thể chuyển sang S3-compatible như Viettel/Bizfly Cloud Storage sau) | Ảnh tối ưu bằng `sharp`, xuất WebP/AVIF |
| Hosting | **VPS Việt Nam** (Ubuntu 24.04, 2 vCPU / 4GB RAM / 60GB SSD trở lên) | Docker Compose: `app` + `postgres` + `caddy` (hoặc Nginx) với SSL tự động |
| CDN / DNS | Cloudflare (gói miễn phí) | Cache ảnh và tài nguyên tĩnh, chống DDoS, ẩn IP VPS |
| Thông báo | **Email** (SMTP: Google Workspace / Zoho / Resend) + **Zalo OA** (ZNS hoặc tin nhắn OA) | Zalo OA cần đăng ký và xét duyệt; trong lúc chờ, dùng email |
| Chống spam | Cloudflare Turnstile + honeypot + giới hạn tần suất (rate limit) | |
| Phân tích | Google Analytics 4 + Google Search Console + Google Tag Manager | Theo dõi sự kiện: gửi form, bấm gọi, bấm Zalo |
| Sao lưu | `pg_dump` hằng ngày + sao lưu thư mục media, giữ 14 ngày, đẩy lên lưu trữ ngoài | |
| CI/CD | GitHub Actions → build Docker image → deploy lên VPS qua SSH | |

---

## 4. Sơ đồ trang (sitemap)

```
/                               Trang chủ
/gioi-thieu                     Giới thiệu (lịch sử, tầm nhìn, ban lãnh đạo, giấy phép)
/dich-vu                        Tổng quan dịch vụ
  /dich-vu/bao-ve-muc-tieu-co-dinh
  /dich-vu/bao-ve-su-kien
  /dich-vu/ap-tai-hang-hoa
  /dich-vu/bao-ve-ngan-hang
  /dich-vu/bao-ve-yeu-nhan-vip
  /dich-vu/dao-tao-nghiep-vu-bao-ve
/linh-vuc/[slug]                Giải pháp theo ngành: nhà máy, tòa nhà, trường học, bệnh viện, công trình, khách sạn… (SEO)
/khu-vuc/[slug]                 Trang theo khu vực: TP.HCM, Bình Dương, Đồng Nai, Long An… (SEO địa phương, chỉ làm khi phục vụ thật)
/du-an                          Dự án / khách hàng tiêu biểu
  /du-an/[slug]                 Chi tiết dự án (case study)
/hinh-anh                       Thư viện ảnh hoạt động (lọc theo dịch vụ)
/tuyen-dung                     Danh sách vị trí đang tuyển
  /tuyen-dung/[slug]            Chi tiết vị trí + form nộp CV
/tin-tuc                        Tin tức & kiến thức
  /tin-tuc/[slug]
/bao-gia                        Form yêu cầu khảo sát & báo giá (nhiều bước)
/lien-he                        Liên hệ + bản đồ Google Maps
/chinh-sach-bao-mat             Chính sách bảo mật dữ liệu cá nhân (theo Nghị định 13/2023)
/admin                          Trang quản trị Payload
```

**Menu chính:** Trang chủ · Giới thiệu · Dịch vụ (mega menu 6 dịch vụ + theo ngành) · Dự án · Tuyển dụng · Tin tức · Liên hệ · nút **[Nhận báo giá]** nổi bật.

**Thành phần cố định:** thanh trên cùng (hotline, email, 24/7); nút nổi góc phải trên mobile gồm Gọi, Zalo, Báo giá; footer gồm thông tin pháp lý đầy đủ (tên công ty, MST, số giấy phép ANTT), bản đồ thu nhỏ, liên kết nhanh.

---

## 5. Nội dung chi tiết từng trang

### 5.1 Trang chủ
1. **Hero:** tiêu đề "Dịch vụ bảo vệ chuyên nghiệp tại TP.HCM – Hơn 15 năm kinh nghiệm", 2 nút "Nhận báo giá miễn phí" và "Gọi 098 116 5566", ảnh hoặc video đội bảo vệ thật.
2. **Dải cam kết:** có mặt trong 15 phút · Phục vụ 24/7 · Bàn giao trong 24–48h · Bảo mật tuyệt đối.
3. **6 dịch vụ:** thẻ có biểu tượng, mô tả ngắn, link chi tiết.
4. **Số liệu thật:** số năm, số nhân sự, số khách hàng, số mục tiêu đang bảo vệ. Số được nhập trong CMS và render sẵn ở server để không bao giờ hiện "0".
5. **Vì sao chọn chúng tôi:** giấy phép Bộ Công an, đào tạo bài bản, bảo hiểm trách nhiệm, giám sát và tuần tra kiểm tra đột xuất.
6. **Quy trình 4 bước:** tiếp nhận → khảo sát miễn phí → đề xuất phương án và báo giá → triển khai và giám sát.
7. **Dự án tiêu biểu:** 3–6 dự án có ảnh thật.
8. **Logo khách hàng:** chỉ đưa logo thật, đã được khách đồng ý.
9. **Lời chứng thực:** có tên, chức danh, công ty (đã xác minh).
10. **Giấy phép và chứng nhận:** ảnh thu nhỏ, bấm để phóng to.
11. **Tin tức mới nhất:** 3 bài.
12. **Form báo giá rút gọn:** tên, SĐT, dịch vụ, ghi chú.

### 5.2 Trang chi tiết dịch vụ (mẫu chung, nội dung riêng cho từng trang)
- Hero + nút báo giá đã chọn sẵn dịch vụ đó.
- Đối tượng phục vụ, phạm vi công việc, quy trình riêng của dịch vụ.
- Trang bị và công cụ (bộ đàm, gậy, đèn pin, máy kiểm tra tuần tra…).
- Tiêu chuẩn nhân sự (chiều cao, đào tạo, chứng chỉ).
- Cách tính phí: các yếu tố ảnh hưởng giá (số chốt, số ca, giờ, khu vực). Có thể ghi "giá tham khảo từ …" nếu doanh nghiệp đồng ý.
- Dự án liên quan, câu hỏi thường gặp (FAQ có schema), dịch vụ khác.
- **Mỗi trang ít nhất 800–1.200 từ nội dung riêng**, không lặp đoạn giữa các trang.

### 5.3 Giới thiệu
Lịch sử hình thành, tầm nhìn và sứ mệnh, giá trị cốt lõi "Đạo đức – Sức khỏe – Chuyên nghiệp", sơ đồ tổ chức, ban lãnh đạo, hồ sơ pháp lý (ảnh + số hiệu), hồ sơ năng lực PDF để tải về.

### 5.4 Báo giá (`/bao-gia`): form nhiều bước
1. Chọn dịch vụ.
2. Thông tin mục tiêu: loại hình, địa chỉ hoặc khu vực, số chốt, số ca/ngày, thời gian bắt đầu, thời hạn hợp đồng (sự kiện: ngày, số khách; VIP: số giờ, số vệ sĩ).
3. Thông tin liên hệ: họ tên, công ty, SĐT, email, kênh liên hệ ưu tiên (gọi / Zalo / email).
4. Đồng ý chính sách bảo mật → Gửi → Trang cảm ơn kèm cam kết "liên hệ lại trong 30 phút".

### 5.5 Tuyển dụng
- Danh sách vị trí lọc theo khu vực và loại hình (chính thức, thời vụ, sự kiện).
- Chi tiết vị trí: mô tả, yêu cầu, mức lương, phúc lợi (BHXH, BHYT, bảo hiểm tai nạn 24/7, đào tạo có chứng chỉ), hạn nộp.
- Form nộp CV tối giản cho mobile: họ tên, năm sinh, SĐT, khu vực mong muốn, chiều cao/cân nặng (tùy chọn), tải CV (PDF/DOC/ảnh, tối đa 5MB, cho phép chụp ảnh CV).
- Khi không có vị trí nào: hiện form "Đăng ký nhận việc" thay vì trang trống.

### 5.6 Dự án, Hình ảnh, Tin tức, Liên hệ
- **Dự án:** loại hình, địa điểm, quy mô (số bảo vệ), thời gian, thách thức và giải pháp, ảnh.
- **Hình ảnh:** album theo dịch vụ, có chú thích địa điểm và thời gian, tải ảnh lười (lazy load).
- **Tin tức:** danh mục (Tin công ty, Kiến thức an ninh, Tuyển dụng), thẻ tag, mục lục, bài liên quan, ngày cập nhật.
- **Liên hệ:** Google Maps nhúng, giờ làm việc, các số hotline, form ngắn.

---

## 6. Mô hình dữ liệu (Payload Collections trên PostgreSQL)

| Collection / Global | Trường chính |
|---|---|
| `users` | email, mật khẩu, họ tên, vai trò (`admin`, `editor`, `sales`, `hr`) |
| `services` | title, slug, icon, mô tả ngắn, hero image, nội dung (rich text / blocks), quy trình, FAQ[], dịch vụ liên quan, SEO meta |
| `industries` | title, slug, nội dung, dịch vụ liên quan, SEO (trang theo ngành) |
| `projects` | title, slug, khách hàng, loại hình, địa điểm, quy mô, thời gian, gallery, dịch vụ, nổi bật (bool) |
| `clients` | tên, logo, website, thứ tự, được phép hiển thị (bool) |
| `testimonials` | tên người, chức danh, công ty, nội dung, ảnh, đã xác minh (bool) |
| `posts` | title, slug, ảnh bìa, tóm tắt, nội dung, danh mục, tags, tác giả, ngày đăng, trạng thái (nháp / xuất bản / hẹn giờ), SEO |
| `categories` | tên, slug |
| `gallery-albums` | tên, dịch vụ, ảnh[] (kèm chú thích, ngày) |
| `jobs` | title, slug, khu vực, loại hình, số lượng, lương, mô tả, yêu cầu, phúc lợi, hạn nộp, trạng thái |
| `quote-requests` (lead) | dịch vụ, thông tin mục tiêu (JSON theo dịch vụ), họ tên, công ty, SĐT, email, kênh ưu tiên, nguồn (UTM, trang gửi), **trạng thái** (mới / đã liên hệ / đã khảo sát / đã báo giá / thắng / thua), người phụ trách, ghi chú nội bộ[], thời điểm tạo |
| `applications` (CV) | vị trí (quan hệ tới `jobs`), họ tên, năm sinh, SĐT, khu vực, file CV, **trạng thái** (mới / đã gọi / phỏng vấn / nhận / loại), ghi chú HR |
| `media` | file, alt (bắt buộc), kích thước tự sinh |
| Global `site-settings` | tên pháp lý, MST, số giấy phép ANTT, địa chỉ, hotline[], email, mạng xã hội, giờ làm việc, tọa độ bản đồ, **số liệu thống kê**, cam kết |
| Global `navigation` | menu header, menu footer |
| Global `homepage` | các khối nội dung trang chủ (sắp xếp bằng blocks) |
| Global `notifications` | danh sách email nhận lead / CV, cấu hình Zalo OA |

**Phân quyền**
- `admin`: toàn quyền.
- `editor`: nội dung (dịch vụ, bài viết, dự án, ảnh).
- `sales`: chỉ xem và cập nhật `quote-requests`.
- `hr`: quản lý `jobs` và `applications`.
- File CV lưu ngoài thư mục public, chỉ tải được khi đã đăng nhập với vai trò `hr` hoặc `admin`.

---

## 7. Luồng xử lý lead và CV

```
Khách gửi form ──► Server Action (validate bằng zod + kiểm tra Turnstile + rate limit)
               ──► Lưu vào PostgreSQL (quote-requests / applications)
               ──► Payload afterChange hook:
                     ├─ Gửi email cho sales/HR (kèm link mở bản ghi trong /admin)
                     ├─ Gửi tin Zalo OA cho nhóm phụ trách
                     └─ Gửi email xác nhận cho khách (nếu có email)
               ──► Trang cảm ơn + sự kiện GA4 "generate_lead"
```
- Việc gửi thông báo chạy nền (Payload Jobs Queue) để form phản hồi nhanh; tự thử lại khi gửi lỗi.
- Trong admin: danh sách lead lọc theo trạng thái, dịch vụ, ngày; xuất CSV/Excel.
- Dashboard nhỏ trong admin: số lead theo tuần, theo dịch vụ, tỷ lệ chuyển đổi.

**Lưu ý Zalo OA:** cần đăng ký Zalo Official Account doanh nghiệp, tạo ứng dụng trên Zalo for Developers và quản lý refresh token định kỳ. Nếu muốn gửi tin cho khách (ZNS), phải đăng ký mẫu tin và trả phí theo tin. Giai đoạn đầu chỉ nên gửi thông báo nội bộ.

---

## 8. Thiết kế giao diện (UI/UX)

- **Màu sắc:** lấy theo logo hiện có. ⚠️ Cần file logo gốc (AI/SVG/PNG nền trong) để trích mã màu và dựng bộ màu chính, phụ, nhấn, trung tính.
- **Font:** Be Vietnam Pro (tiêu đề) + Inter hoặc Be Vietnam Pro (nội dung). Hỗ trợ tiếng Việt tốt, tải qua `next/font`.
- **Phong cách:** nghiêm túc, đáng tin cậy. Dùng ảnh thật của đội ngũ, không dùng ảnh stock nước ngoài. Biểu tượng nét đơn giản (Lucide).
- **Mobile-first:** nút Gọi / Zalo / Báo giá cố định ở cạnh dưới màn hình mobile.
- **Khả năng truy cập:** độ tương phản WCAG AA, alt ảnh đầy đủ, nhãn cho nút chỉ có biểu tượng, điều hướng được bằng bàn phím.
- **Quy trình thiết kế:** wireframe → mockup Figma (trang chủ, dịch vụ, báo giá, tuyển dụng, bài viết; bản desktop và mobile) → duyệt → code.

---

## 9. SEO và hiệu năng

- **Kỹ thuật:** URL tiếng Việt không dấu; mỗi trang có `title` và `meta description` riêng (sửa được trong CMS); một H1 duy nhất; canonical; `sitemap.xml` và `robots.txt` tự sinh; ảnh Open Graph.
- **Schema.org (JSON-LD):** `SecurityService`/`LocalBusiness` (địa chỉ, giờ, SĐT, tọa độ), `Service`, `FAQPage`, `BreadcrumbList`, `Article`, `JobPosting` (để hiện trong Google for Jobs).
- **SEO địa phương:** tạo và tối ưu Google Business Profile; thông tin tên, địa chỉ, SĐT (NAP) thống nhất ở mọi nơi.
- **Nội dung:** kế hoạch 4–8 bài/tháng theo cụm từ khóa (dịch vụ × ngành × khu vực); không đăng bài "Top N công ty" tự xếp hạng mình.
- **Hiệu năng:** mục tiêu Lighthouse ≥ 90 trên mobile; LCP < 2,5s; ảnh WebP/AVIF qua `next/image`; ISR với revalidate khi nội dung được sửa trong CMS.
- **Theo dõi:** GA4, Search Console, sự kiện chuyển đổi (gửi form, bấm gọi, bấm Zalo, tải hồ sơ năng lực).

---

## 10. Bảo mật và tuân thủ

- HTTPS bắt buộc, security headers (CSP, HSTS), admin chỉ truy cập qua HTTPS. Có thể giới hạn IP hoặc thêm xác thực 2 lớp cho `/admin`.
- Mật khẩu mạnh, khóa tài khoản sau nhiều lần đăng nhập sai.
- Validate và giới hạn kích thước/định dạng file CV; đổi tên file ngẫu nhiên; không thực thi file upload.
- **Nghị định 13/2023/NĐ-CP về bảo vệ dữ liệu cá nhân:** có ô đồng ý ở mọi form, trang chính sách bảo mật, thời hạn lưu (ví dụ tự xóa CV sau 12 tháng), chỉ người có quyền mới xem được dữ liệu.
- Cập nhật hệ điều hành và Docker image định kỳ; firewall UFW chỉ mở cổng 80/443/SSH; SSH dùng key, tắt đăng nhập bằng mật khẩu.
- Sao lưu tự động hằng ngày và **thử khôi phục mỗi tháng**.

---

## 11. Cấu trúc mã nguồn dự kiến

```
baovethanglong.com/
├─ src/
│  ├─ app/
│  │  ├─ (frontend)/            # các trang public
│  │  │  ├─ page.tsx
│  │  │  ├─ dich-vu/[slug]/
│  │  │  ├─ tuyen-dung/[slug]/
│  │  │  ├─ tin-tuc/[slug]/
│  │  │  ├─ bao-gia/
│  │  │  └─ ...
│  │  └─ (payload)/admin/       # admin Payload
│  ├─ collections/              # Services, Posts, Jobs, QuoteRequests, Applications...
│  ├─ globals/                  # SiteSettings, Navigation, Homepage
│  ├─ blocks/                   # các khối nội dung kéo thả
│  ├─ components/               # UI dùng chung
│  ├─ lib/                      # mail, zalo, seo, validation
│  └─ payload.config.ts
├─ docker/                      # Dockerfile, docker-compose.yml, Caddyfile
├─ scripts/                     # backup, seed dữ liệu mẫu
└─ .github/workflows/deploy.yml
```

---

## 12. Lộ trình triển khai (khoảng 8–10 tuần)

| Giai đoạn | Thời gian | Công việc | Kết quả |
|---|---|---|---|
| 0. Chuẩn bị | Tuần 1 | Chốt tên pháp lý, số liệu, logo gốc, danh sách khách hàng được phép công bố; mua tên miền, VPS; đăng ký Zalo OA, email tên miền | Bộ tư liệu đầu vào |
| 1. Thiết kế | Tuần 1–3 | Sitemap, wireframe, bộ màu theo logo, mockup Figma desktop và mobile | Thiết kế được duyệt |
| 2. Nền tảng | Tuần 3–4 | Khởi tạo Next.js + Payload + Postgres, Docker, CI/CD, môi trường staging | Staging chạy được |
| 3. CMS và dữ liệu | Tuần 4–5 | Collections, globals, phân quyền, seed dữ liệu 6 dịch vụ | Admin dùng được |
| 4. Giao diện | Tuần 5–7 | Code tất cả các trang, responsive, hiệu ứng nhẹ | Site hoàn chỉnh trên staging |
| 5. Form và thông báo | Tuần 6–7 | Form báo giá nhiều bước, nộp CV, email, Zalo OA, quản lý trạng thái lead/CV | Luồng lead và CV hoạt động |
| 6. Nội dung và SEO | Tuần 6–8 | Viết nội dung riêng cho 6 dịch vụ, giới thiệu, 5–10 bài viết ban đầu, schema, sitemap | Nội dung sẵn sàng |
| 7. Kiểm thử | Tuần 8–9 | Test chức năng, test trên điện thoại, Lighthouse, bảo mật, test sao lưu và khôi phục | Biên bản nghiệm thu |
| 8. Ra mắt | Tuần 9–10 | Trỏ DNS qua Cloudflare, SSL, khai báo Search Console và Google Business Profile, đào tạo nhân viên dùng admin | Website chạy chính thức |
| 9. Sau ra mắt | Liên tục | Theo dõi số liệu, đăng bài đều, cải tiến tỷ lệ chuyển đổi | Báo cáo hằng tháng |

**Giai đoạn 2 (tùy chọn, sau ra mắt):** song ngữ Việt–Anh cho khách FDI; cổng khách hàng xem ca trực và báo cáo sự cố; chatbot tư vấn.

---

## 13. Ước tính chi phí vận hành hằng năm (tham khảo)

| Hạng mục | Ước tính |
|---|---|
| Tên miền .com | ~300.000 đ/năm |
| VPS Việt Nam 2 vCPU / 4GB | ~2–4 triệu đ/năm |
| Cloudflare | Miễn phí |
| Email tên miền (Google Workspace / Zoho) | 0–1,5 triệu đ/người/năm |
| Zalo OA / ZNS | Theo gói và số tin gửi |
| Lưu trữ sao lưu ngoài | ~0,3–1 triệu đ/năm |

*(Giá chỉ để tham khảo, cần kiểm tra báo giá thực tế của nhà cung cấp tại thời điểm mua.)*

---

## 14. Việc cần doanh nghiệp cung cấp hoặc xác nhận

- [ ] **Tên pháp lý chính xác** (TNHH hay Cổ phần), mã số thuế, số GCN ĐKKD.
- [ ] Bản scan giấy phép ANTT 85/GXN, bảo hiểm trách nhiệm, chứng chỉ ISO còn hiệu lực (phiên bản 9001:2015?).
- [ ] **File logo gốc** (AI/SVG) và quy chuẩn nhận diện nếu có.
- [ ] Số liệu thật: năm thành lập, số nhân sự, số khách hàng, số mục tiêu đang bảo vệ, khu vực phục vụ thực tế.
- [ ] Danh sách khách hàng và dự án **được phép công bố** (kèm logo, ảnh).
- [ ] Lời chứng thực có thể xác minh.
- [ ] Ảnh và video thật của đội ngũ, đồng phục, buổi đào tạo, sự kiện.
- [ ] Có công bố giá tham khảo không? Thời gian phản hồi chuẩn (30 phút hay 24h)?
- [ ] Danh sách email và người nhận thông báo lead, CV; tài khoản Zalo OA.
- [ ] Các vị trí đang tuyển dụng thực tế.
- [ ] Hồ sơ năng lực PDF (nếu có).

---

## 15. Tiêu chí nghiệm thu

- Tất cả trang trong sitemap hoạt động, không có link hỏng (kiểm tra bằng công cụ quét link).
- Gửi form báo giá và CV: dữ liệu lưu vào DB và thông báo email, Zalo đến trong vòng 1 phút.
- Lighthouse mobile ≥ 90 ở Performance, SEO, Accessibility, Best Practices.
- Không còn số liệu "0", ảnh mẫu hoặc nội dung giữ chỗ.
- Nhân viên tự đăng được bài viết, vị trí tuyển dụng và cập nhật trạng thái lead sau buổi đào tạo.
- Sao lưu tự động chạy và đã thử khôi phục thành công.
