// Hằng số dùng chung cho CMS và giao diện (không import gì từ Payload để dùng được ở client).
export const PROJECT_CATEGORIES = [
  { label: 'Nhà máy', value: 'nha-may' },
  { label: 'Tòa nhà', value: 'toa-nha' },
  { label: 'Sự kiện', value: 'su-kien' },
  { label: 'Ngân hàng', value: 'ngan-hang' },
  { label: 'Khách sạn', value: 'khach-san' },
  { label: 'VIP', value: 'vip' },
]

export const JOB_TYPES = [
  { label: 'Chính thức', value: 'chinh-thuc' },
  { label: 'Thời vụ', value: 'thoi-vu' },
  { label: 'Sự kiện', value: 'su-kien' },
]

export const SERVICE_OPTIONS = [
  { label: 'Bảo vệ mục tiêu cố định', value: 'bao-ve-muc-tieu-co-dinh' },
  { label: 'Bảo vệ sự kiện', value: 'bao-ve-su-kien' },
  { label: 'Áp tải hàng hóa', value: 'ap-tai-hang-hoa' },
  { label: 'Bảo vệ ngân hàng', value: 'bao-ve-ngan-hang' },
  { label: 'Bảo vệ yếu nhân – VIP', value: 'bao-ve-yeu-nhan-vip' },
  { label: 'Đào tạo nghiệp vụ bảo vệ', value: 'dao-tao-nghiep-vu-bao-ve' },
  { label: 'Khác', value: 'khac' },
]
