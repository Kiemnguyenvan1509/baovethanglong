# Website Bảo Vệ Thăng Long

Next.js 16 + Payload CMS 3 + PostgreSQL (Supabase), giao diện dựa trên bản thiết kế Google Stitch, bộ màu đỏ – đen – trắng theo logo
(`stitch_th_ng_long_security_website/`). Kế hoạch tổng thể: [KE-HOACH-THIET-KE-WEBSITE.md](KE-HOACH-THIET-KE-WEBSITE.md).

## Cấu trúc

```
src/
├─ app/(frontend)/        Các trang public (trang chủ, dịch vụ, dự án, tuyển dụng, tin tức, báo giá, liên hệ…)
│  └─ actions.ts          Server Actions: gửi báo giá / liên hệ / nộp CV
├─ app/(cms)/admin/       Trang quản trị (CMS) tự code theo thiết kế Stitch `stitch_b_o_v_th_ng_long_cms/`
├─ app/(payload)/api/     REST API của Payload (đăng nhập/đăng xuất, phục vụ file ảnh) – GraphQL đã tắt
├─ admin/                 Cấu hình CMS: schema.ts (các mục & ô nhập), actions.ts (lưu/xóa/tải ảnh), ui/ (giao diện)
├─ collections/           Services, Projects, Posts, Categories, Jobs, Clients, Testimonials,
│                         QuoteRequests (lead), Applications (CV), CvFiles, Media, Users
├─ globals/SiteSettings   Thông tin công ty, hotline, số liệu, giấy phép, email nhận thông báo
├─ components/            Header, Footer, thanh hành động mobile, form, thẻ UI
├─ content/defaults.ts    Nội dung khởi tạo (dùng để seed + dự phòng khi DB trống)
├─ lib/                   data (truy vấn CMS), notify (email + Zalo OA), security (rate limit, Turnstile)
└─ migrations/            Migration database (schema baovethanglong)
scripts/                  create-schema, seed, import-photos, apply-seo
```

## Chạy lần đầu (máy dev)

Yêu cầu **Node ≥ 22.23** (Payload 3.96 khuyến nghị; Node 22.19 vẫn chạy được nhưng sẽ có cảnh báo engine).

1. Cài thư viện: `npm install`
2. Sửa file `.env`:
   - `DATABASE_URL` = chuỗi kết nối Supabase (**Session pooler cổng 5432** hoặc Direct connection; không dùng Transaction pooler 6543).
   - `DATABASE_SCHEMA=baovethanglong` – toàn bộ bảng nằm trong schema riêng này, không đụng dự án khác.
3. Tạo schema: `npm run db:schema`
4. Tạo migration đầu tiên và áp dụng:
   ```
   npm run migrate:create -- init
   npm run migrate
   ```
5. Seed dữ liệu mẫu: `npm run seed`
6. Nhập ảnh thật (fanpage + web cũ, đã tối ưu trong `assets/photos/`) vào thư viện Media và gắn vào dịch vụ, dự án, tin tức, giấy phép:
   `npx payload run scripts/import-photos.ts` (chạy lại không tạo trùng)
   Sau đó ghi nội dung SEO + 8 landing page lĩnh vực: `npx payload run scripts/apply-seo.ts` (xem [SEO-VA-QUANG-CAO.md](SEO-VA-QUANG-CAO.md))
7. Chạy: `npm run dev` → website http://localhost:3000.

Trang quản trị: http://localhost:3000/admin (lần đầu, khi chưa có tài khoản nào, màn hình đăng nhập cho tạo tài khoản quản trị). Hướng dẫn: [HUONG-DAN-QUAN-TRI.md](HUONG-DAN-QUAN-TRI.md).

> Không dùng chế độ `push` của Drizzle (đã tắt) vì DB Supabase dùng chung nhiều schema. Mỗi khi sửa collection:
> `npm run migrate:create -- ten-thay-doi` rồi `npm run migrate`.

Khi `DATABASE_URL` chưa cấu hình, website vẫn hiển thị bằng nội dung mặc định (form sẽ báo lỗi và hướng dẫn gọi hotline).

## Phân quyền trang quản trị

| Vai trò | Quyền |
|---|---|
| Quản trị | Toàn quyền, quản lý người dùng & cài đặt |
| Biên tập | Dịch vụ, dự án, tin tức, ảnh, nhận xét, logo khách hàng |
| Kinh doanh | Lead báo giá (xem, đổi trạng thái, ghi chú) |
| Nhân sự | Vị trí tuyển dụng, hồ sơ ứng viên, file CV |

File CV lưu ở `private/cv-files` (ngoài thư mục public) và chỉ HR/Admin đã đăng nhập mới tải được.

## Thông báo lead / CV

- **Email**: điền `SMTP_*` trong `.env`, sau đó vào *Cài đặt website → Thông báo* nhập email nhận lead / CV.
- **Zalo OA**: điền `ZALO_OA_ACCESS_TOKEN` và `ZALO_OA_RECIPIENT_IDS` (user_id của nhân viên đã Quan tâm OA).
  Access token Zalo hết hạn ~25 giờ – cần làm mới bằng refresh token (cron) trước khi chạy thật.
  Tin tư vấn chỉ gửi được cho người đã tương tác với OA trong 7 ngày.
- **Chống spam**: honeypot + giới hạn 5 lần/10 phút/IP; bật thêm Cloudflare Turnstile bằng `NEXT_PUBLIC_TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY`.

## Việc cần làm trước khi ra mắt

- [x] Ảnh thật từ fanpage và web cũ đã gắn vào dịch vụ, dự án, tin tức, giấy phép (`scripts/import-photos.ts`). Ảnh áp tải và ngân hàng hiện là ảnh minh họa – nên thay bằng ảnh thực tế.
- [ ] Giấy bảo hiểm trách nhiệm trên web cũ hết hạn 24/11/2022 – cần bản còn hiệu lực. Chưa có chứng chỉ ISO 9001 để hiển thị.
- [x] Logo thật (khiên đỏ – rồng vàng) lấy từ ảnh đại diện fanpage: `public/brand/`, favicon `src/app/icon.png`. Nên xin file gốc vector (SVG/AI) để nét hơn.
- [x] Pháp lý (khách hàng đã xác nhận 15/12/2026): **Công ty Cổ phần Giải pháp Công nghệ Bảo vệ Thăng Long**, MST 0319183823, Giấy chứng nhận đủ điều kiện ANTT số 109/GCN-C01 (Công an TP.HCM).
- [ ] Còn thiếu năm thành lập và mốc lịch sử thật cho trang Giới thiệu.
- [ ] Dự án, nhận xét, mức lương trong `src/content/defaults.ts` là **dữ liệu mẫu** – thay bằng dữ liệu thật.
      Nhận xét mẫu được seed ở trạng thái *chưa xác minh* nên không hiển thị.
- [ ] Nhập link Google Maps nhúng + tọa độ trong *Cài đặt website*.

## Triển khai VPS

```
docker compose up -d --build
```

`docker-compose.yml` gồm app + Caddy (HTTPS tự động, sửa tên miền trong `Caddyfile`). Ảnh upload và CV lưu trong Docker volume
`media`, `cv-files` – nhớ đưa vào lịch sao lưu cùng `pg_dump --schema=baovethanglong`.
