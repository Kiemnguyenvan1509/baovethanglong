import type { FieldDef } from './schema'

/** Các tab của trang “Thông tin công ty” (global site-settings). */
export const SETTINGS_FIELDS: { key: string; label: string; icon: string; fields: FieldDef[] }[] = [
  {
    key: 'cong-ty',
    label: 'Công ty',
    icon: 'building',
    fields: [
      { type: 'text', name: 'legalName', label: 'Tên công ty', help: 'Tên pháp lý đầy đủ hiển thị ở chân trang website.' },
      { type: 'text', name: 'brandName', label: 'Tên thương hiệu', half: true },
      { type: 'text', name: 'tagline', label: 'Khẩu hiệu', half: true },
      { type: 'text', name: 'taxCode', label: 'Mã số thuế', half: true },
      { type: 'text', name: 'licenseNumber', label: 'Số giấy phép ANTT', half: true },
      { type: 'text', name: 'address', label: 'Địa chỉ' },
      { type: 'text', name: 'workingHours', label: 'Giờ làm việc' },
      { type: 'text', name: 'responseTime', label: 'Cam kết thời gian phản hồi', help: 'VD: 30 phút – hiện ở form báo giá.' },
    ],
  },
  {
    key: 'lien-he',
    label: 'Liên hệ',
    icon: 'phone',
    fields: [
      { type: 'list', name: 'hotlines', itemKey: 'number', label: 'Hotline', help: 'Số đầu tiên là số chính (nút Gọi ngay).', addLabel: '+ Thêm số' },
      { type: 'email', name: 'email', label: 'Email' },
      { type: 'text', name: 'zaloPhone', label: 'Số Zalo', half: true },
      { type: 'text', name: 'facebookUrl', label: 'Link Facebook', half: true },
      { type: 'text', name: 'mapEmbedUrl', label: 'Link Google Maps', help: 'Google Maps → Chia sẻ → Nhúng bản đồ → copy đường link trong src="…".' },
      { type: 'image', name: 'profilePdf', label: 'Hồ sơ năng lực (PDF)', help: 'Không bắt buộc – hiện nút tải ở trang Giới thiệu.' },
      { type: 'heading', label: 'Nhận thông báo', help: 'Email nhận khi có khách gửi yêu cầu báo giá hoặc hồ sơ ứng viên.' },
      { type: 'list', name: 'quoteEmails', itemKey: 'email', label: 'Email nhận yêu cầu báo giá', addLabel: '+ Thêm email' },
      { type: 'list', name: 'applicationEmails', itemKey: 'email', label: 'Email nhận hồ sơ ứng viên', addLabel: '+ Thêm email' },
    ],
  },
  {
    key: 'so-lieu',
    label: 'Số liệu',
    icon: 'bar-chart',
    fields: [
      {
        type: 'repeater',
        name: 'stats',
        label: 'Con số nổi bật',
        help: '4 con số nổi bật hiển thị trên trang chủ.',
        titleField: 'label',
        addLabel: '+ Thêm con số',
        fields: [
          { type: 'text', name: 'value', label: 'Giá trị', placeholder: '15+' },
          { type: 'text', name: 'label', label: 'Mô tả', placeholder: 'Năm kinh nghiệm' },
        ],
      },
    ],
  },
  {
    key: 'giay-phep',
    label: 'Giấy phép',
    icon: 'file-badge',
    fields: [
      {
        type: 'repeater',
        name: 'licenses',
        label: 'Giấy phép & chứng nhận',
        help: 'Hiển thị ở trang chủ và trang Giới thiệu. Che thông tin cá nhân trước khi tải ảnh lên.',
        titleField: 'title',
        addLabel: '+ Thêm giấy phép',
        fields: [
          { type: 'image', name: 'image', label: 'Ảnh giấy tờ' },
          { type: 'text', name: 'title', label: 'Tên giấy tờ' },
          { type: 'text', name: 'description', label: 'Mô tả' },
        ],
      },
    ],
  },
]
