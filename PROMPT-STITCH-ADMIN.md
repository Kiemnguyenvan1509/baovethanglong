# PROMPT GOOGLE STITCH – TRANG QUẢN TRỊ NỘI DUNG (CMS)

> **Mục tiêu:** một trang quản trị **đơn giản, gọn gàng** để khách hàng tự **thêm – sửa – xóa** nội dung và ảnh trên website. Không làm biểu đồ, báo cáo hay tính năng phức tạp.
> Giao diện đồng bộ với website: **đỏ – đen – trắng**, font **Be Vietnam Pro**, logo Thăng Long Security.
> Admin chạy trên **Payload CMS 3**, nên prompt bám đúng bố cục sẵn có của Payload (menu trái, danh sách dạng bảng, form sửa). Nhờ vậy lập trình viên chủ yếu chỉ cần đổi CSS là áp được.

---

## Cách dùng

1. Mở https://stitch.withgoogle.com → tạo project mới **"Thang Long CMS"** → chọn **Web**.
2. Dán **Prompt 1** trước. Ưng rồi mới dán **Prompt 2 → 5** trong **cùng project** để giữ phong cách.
3. Mỗi prompt tạo bản **máy tính 1440px** và **điện thoại 390px**.
4. Xong thì **Export (HTML/Tailwind)** và để file zip vào thư mục dự án để lập trình viên áp vào.

**Bảng màu (giống website):**

| Màu | Mã | Dùng cho |
|---|---|---|
| Đen | `#0E0E10` | Menu trái, tiêu đề |
| Đỏ thương hiệu | `#D71920` | Nút chính "Lưu", "Tạo mới", mục đang chọn |
| Đỏ nhạt | `#FDECEC` | Nền thông báo nhẹ |
| Nền trang / nền khối | `#F6F6F7` / `#FFFFFF` | |
| Viền | `#E4E4E7` | |
| Chữ phụ | `#5F6168` | Mô tả, gợi ý |
| Xanh lá | `#15803D` | Thông báo "Đã lưu" |

---

## Prompt 1 – Phong cách chung + Đăng nhập + Màn hình chính

```
Design a SIMPLE content management admin (CMS) for "Bảo Vệ Thăng Long", a security guard company website. Users are non-technical office staff who only need to add, edit and delete website content and photos. Keep it clean, calm and minimal – no charts, no analytics, no complex features. ALL text in Vietnamese. Generate Desktop 1440px and Mobile 390px.

STYLE (use for every screen)
- Match the public website brand: RED #D71920, BLACK #0E0E10, WHITE. Page background #F6F6F7, white cards, borders #E4E4E7, secondary text #5F6168, success green #15803D.
- Font "Be Vietnam Pro": page title 26px bold, body 15px, labels 14px semibold. Lucide outline icons.
- Buttons: primary = solid red #D71920 with white text (Lưu, Tạo mới); secondary = white with gray border; delete = red text button. Height 40–44px, radius 10px.
- Inputs: 44px tall, label above, light gray border, red focus ring, short helper text below in gray.
- Cards radius 14px, very soft shadow. Generous white space. Nothing flashy.

LAYOUT
- Left sidebar 248px, black #0E0E10: logo (red shield) + "BẢO VỆ THĂNG LONG" at top. Menu items with icons, grouped:
  NỘI DUNG WEBSITE: Dịch vụ, Lĩnh vực, Dự án, Tin tức, Danh mục tin, Nhận xét khách hàng, Logo khách hàng, Tuyển dụng.
  ẢNH: Thư viện ảnh.
  CÀI ĐẶT: Thông tin công ty, Tài khoản.
  Active item: red left bar + slightly lighter background. Bottom: user name + "Đăng xuất".
- Top bar white: breadcrumb on the left, button "Xem website ↗" and avatar on the right.

SCREEN A – LOGIN: centered white card on #F6F6F7 background with a thin red line on top: logo, "Đăng nhập trang quản trị", fields Email and Mật khẩu (eye icon), link "Quên mật khẩu?", full-width red button "Đăng nhập". Simple, no big images.

SCREEN B – HOME (Bảng điều khiển): greeting "Xin chào, Vũ Nam Dương"; one line "Chọn mục cần cập nhật bên dưới. Bấm Lưu là website thay đổi ngay."; then a grid of 8 simple tiles (icon, name, short description, item count), each opening that section: Thông tin công ty, Dịch vụ (6), Lĩnh vực (8), Dự án (4), Tin tức (3), Tuyển dụng (3), Thư viện ảnh (33), Nhận xét khách hàng. Hover: red border.

MOBILE: sidebar becomes a hamburger drawer (black), tiles in 2 columns, buttons ≥ 44px.
```

---

## Prompt 2 – Danh sách (dùng chung cho mọi mục)

```
Same style. Design the LIST screen used for every content type, shown with "Dự án" as the example. Desktop 1440px and Mobile 390px. Vietnamese text.

- Header: title "Dự án" + "4 mục"; red button "+ Tạo mới" on the right.
- One search box "Tìm theo tên…" (no complex filters).
- Simple white table: small square thumbnail · Tên (bold, clickable) · Loại hình · Ngày cập nhật · Hiển thị (small green "Đang hiện" / gray "Đang ẩn" label) · actions "Sửa" and "Xóa" (red text).
- Checkbox column for selecting several rows; when selected, a small bar appears: "Đã chọn 2 – Xóa".
- Simple pagination "1–10 / 24".
- Empty state: icon + "Chưa có mục nào" + red button "+ Tạo mục đầu tiên".
- Delete confirmation dialog: "Xóa dự án này?" / "Thao tác này không hoàn tác được." / buttons "Hủy" and red "Xóa".

MOBILE: each row becomes a card (thumbnail, name, date, "Sửa" / "Xóa"); sticky bottom red "+ Tạo mới".
```

---

## Prompt 3 – Form thêm / sửa nội dung (dùng chung)

```
Same style. Design the ADD/EDIT FORM used for every content type, shown with "Sửa dự án" as the example. Desktop 1440px and Mobile 390px. Vietnamese text.

- Header: breadcrumb "Dự án / Sự kiện ra mắt AIRO"; on the right: secondary "Xem trên website ↗", red "Lưu", and a "Xóa" text button in red.
- One centered white card (max 820px), fields stacked one per row with clear labels and helper text:
  Tên dự án · Đường dẫn (auto, with hint "Để trống sẽ tự tạo") · Loại hình (select) · Địa điểm · Năm · Tóm tắt (textarea) · Mô tả chi tiết (simple rich-text editor with basic toolbar: đậm, nghiêng, tiêu đề, danh sách, liên kết, chèn ảnh) · switch "Hiện ở trang chủ".
- IMAGE FIELD "Ảnh bìa": shows current photo preview with buttons "Thay ảnh", "Chọn từ thư viện", "Gỡ ảnh"; when empty, a dashed drop zone "Kéo thả ảnh vào đây hoặc bấm để chọn ảnh".
- MULTI-IMAGE FIELD "Thư viện ảnh": row of thumbnails, each with a small "×" to remove, plus a "+ Thêm ảnh" tile.
- REPEATABLE LIST example "Câu hỏi thường gặp": each item is a collapsible row (Câu hỏi + Trả lời) with "Xóa dòng"; button "+ Thêm câu hỏi" below.
- Collapsed section at the bottom "Tối ưu Google (không bắt buộc)": Tiêu đề hiển thị trên Google, Mô tả ngắn – with a small Google result preview.
- After saving: green toast "Đã lưu – website đã cập nhật". If leaving with unsaved changes: dialog "Bạn có thay đổi chưa lưu".

MOBILE: full-width fields, sticky bottom bar with red "Lưu".
```

---

## Prompt 4 – Thư viện ảnh

```
Same style. Design the PHOTO LIBRARY "Thư viện ảnh". Desktop 1440px and Mobile 390px. Vietnamese text.

- Header: title + "33 ảnh"; red button "Tải ảnh lên".
- Dashed drop zone at the top: "Kéo thả ảnh vào đây hoặc bấm để chọn" + hint "JPG, PNG, WebP – tối đa 10MB".
- Search box "Tìm ảnh…".
- Grid of square thumbnails with file name under each; checkbox on hover to select several and delete.
- Clicking a photo opens a side panel: large preview, field "Mô tả ảnh" (helper: "Mô tả ngắn nội dung ảnh, giúp Google hiểu ảnh"), buttons "Thay ảnh khác", "Tải xuống", red "Xóa ảnh", and red "Lưu".
- Upload in progress: small list with thumbnails and red progress bars.

MOBILE: 2-column grid; "Tải ảnh lên" offers "Chụp ảnh" and "Chọn từ máy"; photo details open full screen.
```

---

## Prompt 5 – Thông tin công ty (cài đặt chung)

```
Same style. Design the SETTINGS form "Thông tin công ty" – information shown on every page of the website (header, footer, contact page). Desktop 1440px and Mobile 390px. Vietnamese text.

- Note box at top (soft red #FDECEC): "Thông tin ở đây hiển thị trên toàn bộ website."
- Simple horizontal tabs: "Công ty" · "Liên hệ" · "Số liệu" · "Giấy phép".
- Tab Công ty: Tên công ty, Tên thương hiệu, Khẩu hiệu, Mã số thuế, Số giấy phép ANTT, Địa chỉ, Giờ làm việc.
- Tab Liên hệ: Hotline (list with "+ Thêm số" and remove), Email, Số Zalo, Link Facebook, Link Google Maps.
- Tab Số liệu: 4 small rows "Giá trị" + "Mô tả" (e.g. 15+ · Năm kinh nghiệm).
- Tab Giấy phép: list of documents with thumbnail, name, "Thay ảnh", "Xóa", and "+ Thêm giấy phép".
- Red "Lưu" button top right and sticky at the bottom on mobile; green toast "Đã lưu".

MOBILE: tabs scroll horizontally, one field per row.
```

---

## Chỉnh nhanh (nếu cần)

- Gọn hơn nữa: `Make it even simpler: fewer borders, more white space, only red for the Save and Create buttons.`
- Chữ to cho người lớn tuổi: `Increase body text to 16px and buttons to 48px height, keep labels very clear.`
- Kiểm tra đồng bộ: `Check all screens use the same sidebar, header, buttons, spacing and Vietnamese wording.`

---

## Ghi chú cho lập trình viên

- Payload **đã có sẵn** tất cả chức năng trong các prompt: danh sách, tìm kiếm, thêm, sửa, xóa, xóa nhiều mục, tải ảnh, kéo thả, chọn ảnh từ thư viện, danh sách lặp, xác nhận xóa, thông báo đã lưu, nút xem trên website.
- Phần cần làm chủ yếu là **đổi giao diện**:
  - Màu, font, nút, ô nhập, bảng: chỉnh trong `src/app/(payload)/custom.scss`.
  - Logo: `src/components/admin/Brand.tsx`.
  - Màn hình chính dạng ô lối tắt: `src/components/admin/Dashboard.tsx`.
- Menu trái hiện có cả nhóm "Lead báo giá / Hồ sơ ứng viên" (dành cho kinh doanh và nhân sự). Thiết kế này không vẽ các nhóm đó, nhưng vẫn giữ trong menu. Có thể ẩn với tài khoản chỉ có vai trò biên tập nội dung.
