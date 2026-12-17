/**
 * Cấu hình trang quản trị (CMS) – mỗi mục khai báo: đường dẫn, nhãn, cột danh sách và các ô trong form.
 * Danh sách / form / xóa dùng chung, nên thêm mục mới chỉ cần khai báo ở đây.
 * Tên ô dùng đường dẫn chấm cho dữ liệu lồng (VD: 'meta.title', 'details.address').
 */
import { JOB_TYPES, PROJECT_CATEGORIES, SERVICE_OPTIONS } from '@/lib/constants'

export type Role = 'admin' | 'editor' | 'sales' | 'hr'
type Opt = { label: string; value: string }

export type SubField =
  | { type: 'text' | 'textarea' | 'number'; name: string; label: string; placeholder?: string }
  | { type: 'image'; name: string; label: string }

export type FieldDef =
  | { type: 'text' | 'email' | 'number' | 'date'; name: string; label: string; help?: string; required?: boolean; placeholder?: string; readOnly?: boolean; half?: boolean }
  | { type: 'textarea'; name: string; label: string; help?: string; required?: boolean; rows?: number; maxLength?: number; readOnly?: boolean }
  | { type: 'select'; name: string; label: string; help?: string; options: Opt[]; required?: boolean; half?: boolean }
  | { type: 'switch'; name: string; label: string; help?: string }
  | { type: 'image'; name: string; label: string; help?: string }
  | { type: 'gallery'; name: string; label: string; help?: string }
  | { type: 'list'; name: string; label: string; help?: string; itemKey: string; addLabel?: string }
  | { type: 'repeater'; name: string; label: string; help?: string; fields: SubField[]; addLabel?: string; titleField?: string }
  | { type: 'richtext'; name: string; label: string; help?: string }
  | { type: 'relation'; name: string; label: string; help?: string; relationTo: string; titleField: string; many?: boolean }
  | { type: 'seo' }
  | { type: 'heading'; label: string; help?: string }
  | { type: 'info'; name: string; label: string }
  | { type: 'file'; name: string; label: string; relationTo: string }
  | { type: 'password'; name: string; label: string; help?: string }
  | { type: 'multiselect'; name: string; label: string; help?: string; options: Opt[] }

export type ListCol = {
  field: string
  label: string
  kind?: 'text' | 'date' | 'options' | 'visible' | 'status'
  options?: Opt[]
  /** visible: giá trị nào coi là "Đang hiện" */
  visibleWhen?: unknown
}

export type CollectionDef = {
  key: string // đường dẫn trên admin: /admin/<key>
  slug: string // slug collection Payload
  label: string
  singular: string
  icon: string
  group: 'content' | 'customers' | 'system'
  roles: Role[]
  description: string
  titleField: string
  imageField?: string
  searchFields: string[]
  columns: ListCol[]
  fields: FieldDef[]
  defaultSort?: string
  publicPath?: (doc: Record<string, unknown>) => string | null
  drafts?: boolean
  canCreate?: boolean
}

const yesNo: Opt[] = [
  { label: 'Đang hiện', value: 'true' },
  { label: 'Đang ẩn', value: 'false' },
]

const LEAD_STATUS: Opt[] = [
  { label: 'Mới', value: 'new' },
  { label: 'Đã liên hệ', value: 'contacted' },
  { label: 'Đã khảo sát', value: 'surveyed' },
  { label: 'Đã báo giá', value: 'quoted' },
  { label: 'Thắng', value: 'won' },
  { label: 'Thua', value: 'lost' },
]
const APP_STATUS: Opt[] = [
  { label: 'Mới', value: 'new' },
  { label: 'Đã gọi', value: 'called' },
  { label: 'Hẹn phỏng vấn', value: 'interview' },
  { label: 'Nhận việc', value: 'hired' },
  { label: 'Không phù hợp', value: 'rejected' },
]
const ICONS: Opt[] = [
  { label: 'Tòa nhà', value: 'building-2' },
  { label: 'Sự kiện', value: 'calendar-check' },
  { label: 'Xe tải', value: 'truck' },
  { label: 'Ngân hàng', value: 'landmark' },
  { label: 'Vệ sĩ', value: 'user-check' },
  { label: 'Đào tạo', value: 'graduation-cap' },
  { label: 'Khiên', value: 'shield-check' },
]
const faq: FieldDef = {
  type: 'repeater',
  name: 'faq',
  label: 'Câu hỏi thường gặp',
  help: 'Bấm vào từng dòng để mở rộng và chỉnh sửa câu hỏi.',
  titleField: 'question',
  addLabel: '+ Thêm câu hỏi',
  fields: [
    { type: 'text', name: 'question', label: 'Câu hỏi' },
    { type: 'textarea', name: 'answer', label: 'Trả lời' },
  ],
}
const slug = (base: string): FieldDef => ({
  type: 'text',
  name: 'slug',
  label: 'Đường dẫn',
  help: `Để trống sẽ tự tạo. Địa chỉ trang: ${base}<đường-dẫn>`,
})

export const COLLECTIONS: CollectionDef[] = [
  {
    key: 'dich-vu',
    slug: 'services',
    label: 'Dịch vụ',
    singular: 'dịch vụ',
    icon: 'shield',
    group: 'content',
    roles: ['editor'],
    description: 'Các gói dịch vụ bảo vệ trên website.',
    titleField: 'title',
    imageField: 'heroImage',
    searchFields: ['title'],
    defaultSort: 'order',
    publicPath: (d) => `/dich-vu/${d.slug}`,
    columns: [
      { field: 'title', label: 'Tên' },
      { field: 'order', label: 'Thứ tự' },
      { field: 'updatedAt', label: 'Ngày cập nhật', kind: 'date' },
    ],
    fields: [
      { type: 'text', name: 'title', label: 'Tên dịch vụ', required: true },
      slug('/dich-vu/'),
      { type: 'textarea', name: 'shortDescription', label: 'Mô tả ngắn', help: 'Hiện trên thẻ dịch vụ (tối đa 220 ký tự).', required: true, maxLength: 220 },
      { type: 'select', name: 'icon', label: 'Biểu tượng', options: ICONS, half: true },
      { type: 'number', name: 'order', label: 'Thứ tự hiển thị', help: 'Số nhỏ hiện trước.', half: true },
      { type: 'image', name: 'heroImage', label: 'Ảnh đại diện' },
      { type: 'textarea', name: 'intro', label: 'Đoạn giới thiệu', rows: 4 },
      { type: 'list', name: 'audiences', itemKey: 'label', label: 'Đối tượng phục vụ', addLabel: '+ Thêm đối tượng' },
      { type: 'list', name: 'scope', itemKey: 'item', label: 'Phạm vi công việc', addLabel: '+ Thêm hạng mục' },
      { type: 'repeater', name: 'process', label: 'Quy trình triển khai', titleField: 'title', addLabel: '+ Thêm bước', fields: [{ type: 'text', name: 'title', label: 'Bước' }, { type: 'textarea', name: 'description', label: 'Mô tả' }] },
      { type: 'list', name: 'equipment', itemKey: 'label', label: 'Trang thiết bị', addLabel: '+ Thêm thiết bị' },
      { type: 'repeater', name: 'standards', label: 'Tiêu chuẩn nhân sự', titleField: 'label', addLabel: '+ Thêm tiêu chuẩn', fields: [{ type: 'text', name: 'value', label: 'Giá trị (VD: 1m65+)' }, { type: 'text', name: 'label', label: 'Mô tả' }] },
      { type: 'repeater', name: 'pricingFactors', label: 'Chi phí phụ thuộc vào', titleField: 'title', addLabel: '+ Thêm yếu tố', fields: [{ type: 'text', name: 'title', label: 'Yếu tố' }, { type: 'textarea', name: 'description', label: 'Giải thích' }] },
      { type: 'gallery', name: 'gallery', label: 'Ảnh triển khai thực tế' },
      { type: 'richtext', name: 'content', label: 'Nội dung chi tiết', help: 'Bài viết thêm cuối trang dịch vụ (không bắt buộc).' },
      faq,
      { type: 'seo' },
    ],
  },
  {
    key: 'linh-vuc',
    slug: 'industries',
    label: 'Lĩnh vực',
    singular: 'lĩnh vực',
    icon: 'factory',
    group: 'content',
    roles: ['editor'],
    description: 'Trang nhà máy, chung cư, trường học… dùng cho quảng cáo.',
    titleField: 'title',
    imageField: 'heroImage',
    searchFields: ['title', 'keyword'],
    defaultSort: 'order',
    publicPath: (d) => `/linh-vuc/${d.slug}`,
    columns: [
      { field: 'title', label: 'Tên' },
      { field: 'keyword', label: 'Từ khóa chính' },
      { field: 'updatedAt', label: 'Ngày cập nhật', kind: 'date' },
    ],
    fields: [
      { type: 'text', name: 'title', label: 'Tiêu đề trang', help: 'Nên chứa từ khóa chính, VD: “Dịch vụ bảo vệ nhà máy”.', required: true },
      slug('/linh-vuc/'),
      { type: 'text', name: 'navLabel', label: 'Tên ngắn', help: 'Hiện ở menu và thẻ.', required: true, half: true },
      { type: 'text', name: 'keyword', label: 'Từ khóa chính', half: true },
      { type: 'select', name: 'icon', label: 'Biểu tượng', options: ICONS, half: true },
      { type: 'number', name: 'order', label: 'Thứ tự', half: true },
      { type: 'image', name: 'heroImage', label: 'Ảnh đầu trang' },
      { type: 'textarea', name: 'intro', label: 'Đoạn mở đầu', required: true, rows: 4 },
      { type: 'list', name: 'painPoints', itemKey: 'item', label: 'Vấn đề khách hàng thường gặp', addLabel: '+ Thêm vấn đề' },
      { type: 'repeater', name: 'solutions', label: 'Giải pháp', titleField: 'title', addLabel: '+ Thêm giải pháp', fields: [{ type: 'text', name: 'title', label: 'Tiêu đề' }, { type: 'textarea', name: 'description', label: 'Mô tả' }] },
      { type: 'list', name: 'checklist', itemKey: 'item', label: 'Cam kết', addLabel: '+ Thêm cam kết' },
      { type: 'relation', name: 'relatedServices', label: 'Dịch vụ liên quan', relationTo: 'services', titleField: 'title', many: true },
      { type: 'gallery', name: 'gallery', label: 'Ảnh thực tế' },
      { type: 'richtext', name: 'content', label: 'Nội dung bổ sung' },
      faq,
      { type: 'seo' },
    ],
  },
  {
    key: 'du-an',
    slug: 'projects',
    label: 'Dự án',
    singular: 'dự án',
    icon: 'briefcase',
    group: 'content',
    roles: ['editor'],
    description: 'Công trình và mục tiêu bảo vệ tiêu biểu.',
    titleField: 'title',
    imageField: 'coverImage',
    searchFields: ['title', 'location'],
    defaultSort: '-updatedAt',
    publicPath: (d) => `/du-an/${d.slug}`,
    columns: [
      { field: 'title', label: 'Tên' },
      { field: 'category', label: 'Loại hình', kind: 'options', options: PROJECT_CATEGORIES },
      { field: 'updatedAt', label: 'Ngày cập nhật', kind: 'date' },
      { field: 'featured', label: 'Trang chủ', kind: 'visible', visibleWhen: true },
    ],
    fields: [
      { type: 'text', name: 'title', label: 'Tên dự án', help: 'Tên hiển thị trên trang chủ và trang chi tiết dự án.', required: true },
      slug('/du-an/'),
      { type: 'select', name: 'category', label: 'Loại hình', options: PROJECT_CATEGORIES, required: true, half: true },
      { type: 'text', name: 'location', label: 'Địa điểm', half: true },
      { type: 'text', name: 'client', label: 'Khách hàng', half: true },
      { type: 'number', name: 'year', label: 'Năm', half: true },
      { type: 'number', name: 'guards', label: 'Số bảo vệ', half: true },
      { type: 'text', name: 'schedule', label: 'Thời gian trực (VD: 24/7)', half: true },
      { type: 'textarea', name: 'excerpt', label: 'Tóm tắt', help: 'Hiển thị ngắn gọn trên thẻ dự án (khoảng 2–3 dòng).', rows: 3 },
      { type: 'textarea', name: 'challenge', label: 'Thách thức', rows: 3 },
      { type: 'textarea', name: 'solution', label: 'Giải pháp', rows: 3 },
      { type: 'textarea', name: 'result', label: 'Kết quả', rows: 3 },
      { type: 'switch', name: 'featured', label: 'Hiện ở trang chủ', help: 'Bật để hiển thị tại mục Dự án tiêu biểu trên trang chủ.' },
      { type: 'image', name: 'coverImage', label: 'Ảnh bìa' },
      { type: 'gallery', name: 'gallery', label: 'Thư viện ảnh', help: 'Hình ảnh thực tế hiển thị trong trang dự án.' },
      { type: 'relation', name: 'services', label: 'Dịch vụ', relationTo: 'services', titleField: 'title', many: true },
      { type: 'seo' },
    ],
  },
  {
    key: 'tin-tuc',
    slug: 'posts',
    label: 'Tin tức',
    singular: 'bài viết',
    icon: 'newspaper',
    group: 'content',
    roles: ['editor'],
    description: 'Bài viết, kiến thức an ninh, tin công ty.',
    titleField: 'title',
    imageField: 'coverImage',
    searchFields: ['title'],
    defaultSort: '-publishedAt',
    drafts: true,
    publicPath: (d) => `/tin-tuc/${d.slug}`,
    columns: [
      { field: 'title', label: 'Tiêu đề' },
      { field: 'publishedAt', label: 'Ngày đăng', kind: 'date' },
      { field: '_status', label: 'Hiển thị', kind: 'visible', visibleWhen: 'published' },
    ],
    fields: [
      { type: 'text', name: 'title', label: 'Tiêu đề', required: true },
      slug('/tin-tuc/'),
      { type: 'select', name: '_status', label: 'Trạng thái', options: [{ label: 'Đã xuất bản (hiện trên web)', value: 'published' }, { label: 'Bản nháp (đang ẩn)', value: 'draft' }], half: true },
      { type: 'date', name: 'publishedAt', label: 'Ngày đăng', half: true },
      { type: 'relation', name: 'category', label: 'Danh mục', relationTo: 'categories', titleField: 'title' },
      { type: 'image', name: 'coverImage', label: 'Ảnh bìa' },
      { type: 'textarea', name: 'excerpt', label: 'Tóm tắt', maxLength: 300, rows: 3 },
      { type: 'richtext', name: 'content', label: 'Nội dung bài viết' },
      { type: 'seo' },
    ],
  },
  {
    key: 'danh-muc-tin',
    slug: 'categories',
    label: 'Danh mục tin',
    singular: 'danh mục',
    icon: 'folder',
    group: 'content',
    roles: ['editor'],
    description: 'Nhóm bài viết tin tức.',
    titleField: 'title',
    searchFields: ['title'],
    columns: [
      { field: 'title', label: 'Tên' },
      { field: 'slug', label: 'Đường dẫn' },
    ],
    fields: [{ type: 'text', name: 'title', label: 'Tên danh mục', required: true }, slug('/tin-tuc?danh_muc=')],
  },
  {
    key: 'nhan-xet',
    slug: 'testimonials',
    label: 'Nhận xét khách hàng',
    singular: 'nhận xét',
    icon: 'star',
    group: 'content',
    roles: ['editor'],
    description: 'Chỉ hiện trên web khi bật “Đã xác minh”.',
    titleField: 'name',
    imageField: 'avatar',
    searchFields: ['name', 'company'],
    columns: [
      { field: 'name', label: 'Họ tên' },
      { field: 'company', label: 'Công ty' },
      { field: 'verified', label: 'Hiển thị', kind: 'visible', visibleWhen: true },
    ],
    fields: [
      { type: 'text', name: 'name', label: 'Họ tên', required: true },
      { type: 'text', name: 'position', label: 'Chức danh', half: true },
      { type: 'text', name: 'company', label: 'Công ty', half: true },
      { type: 'textarea', name: 'content', label: 'Nội dung nhận xét', required: true, rows: 4 },
      { type: 'number', name: 'rating', label: 'Số sao (1–5)', half: true },
      { type: 'image', name: 'avatar', label: 'Ảnh đại diện' },
      { type: 'switch', name: 'verified', label: 'Đã xác minh – cho phép hiển thị', help: 'Chỉ bật khi khách hàng đồng ý và nhận xét là thật.' },
    ],
  },
  {
    key: 'logo-khach-hang',
    slug: 'clients',
    label: 'Logo khách hàng',
    singular: 'khách hàng',
    icon: 'badge-check',
    group: 'content',
    roles: ['editor'],
    description: 'Logo hiện ở trang chủ khi khách đồng ý.',
    titleField: 'name',
    imageField: 'logo',
    searchFields: ['name'],
    defaultSort: 'order',
    columns: [
      { field: 'name', label: 'Tên' },
      { field: 'order', label: 'Thứ tự' },
      { field: 'visible', label: 'Hiển thị', kind: 'visible', visibleWhen: true },
    ],
    fields: [
      { type: 'text', name: 'name', label: 'Tên khách hàng', required: true },
      { type: 'image', name: 'logo', label: 'Logo' },
      { type: 'text', name: 'website', label: 'Website', half: true },
      { type: 'number', name: 'order', label: 'Thứ tự', half: true },
      { type: 'switch', name: 'visible', label: 'Khách hàng đã đồng ý công bố', help: 'Chỉ hiện trên website khi bật.' },
    ],
  },
  {
    key: 'tuyen-dung',
    slug: 'jobs',
    label: 'Tuyển dụng',
    singular: 'vị trí',
    icon: 'megaphone',
    group: 'content',
    roles: ['hr'],
    description: 'Vị trí đang tuyển, mức lương, khu vực.',
    titleField: 'title',
    searchFields: ['title', 'location'],
    defaultSort: '-updatedAt',
    publicPath: (d) => `/tuyen-dung/${d.slug}`,
    columns: [
      { field: 'title', label: 'Vị trí' },
      { field: 'location', label: 'Khu vực' },
      { field: 'type', label: 'Loại hình', kind: 'options', options: JOB_TYPES },
      { field: 'status', label: 'Hiển thị', kind: 'visible', visibleWhen: 'open' },
    ],
    fields: [
      { type: 'text', name: 'title', label: 'Tên vị trí', required: true },
      slug('/tuyen-dung/'),
      { type: 'select', name: 'status', label: 'Trạng thái', options: [{ label: 'Đang tuyển (hiện trên web)', value: 'open' }, { label: 'Đã đóng (ẩn)', value: 'closed' }], half: true },
      { type: 'select', name: 'type', label: 'Loại hình', options: JOB_TYPES, half: true },
      { type: 'text', name: 'location', label: 'Khu vực làm việc', required: true, half: true },
      { type: 'number', name: 'quantity', label: 'Số lượng', half: true },
      { type: 'number', name: 'salaryMin', label: 'Lương từ (triệu)', half: true },
      { type: 'number', name: 'salaryMax', label: 'Lương đến (triệu)', half: true },
      { type: 'text', name: 'salaryText', label: 'Hoặc ghi lương dạng chữ', help: 'VD: 350.000đ/ca – dùng khi không ghi khoảng lương.' },
      { type: 'date', name: 'deadline', label: 'Hạn nộp', half: true },
      { type: 'textarea', name: 'summary', label: 'Mô tả ngắn', rows: 3 },
      { type: 'list', name: 'responsibilities', itemKey: 'item', label: 'Mô tả công việc', addLabel: '+ Thêm dòng' },
      { type: 'list', name: 'requirements', itemKey: 'item', label: 'Yêu cầu', addLabel: '+ Thêm dòng' },
      { type: 'list', name: 'benefits', itemKey: 'item', label: 'Quyền lợi', addLabel: '+ Thêm dòng' },
    ],
  },
  // ----- Khách hàng tiềm năng & ứng viên (kinh doanh / nhân sự) -----
  {
    key: 'lead',
    slug: 'quote-requests',
    label: 'Yêu cầu báo giá',
    singular: 'yêu cầu',
    icon: 'inbox',
    group: 'customers',
    roles: ['sales'],
    description: 'Khách gửi form báo giá, liên hệ trên website.',
    titleField: 'name',
    searchFields: ['name', 'phone', 'company'],
    defaultSort: '-createdAt',
    canCreate: false,
    columns: [
      { field: 'name', label: 'Khách hàng' },
      { field: 'phone', label: 'Số điện thoại' },
      { field: 'service', label: 'Dịch vụ', kind: 'options', options: SERVICE_OPTIONS },
      { field: 'createdAt', label: 'Ngày gửi', kind: 'date' },
      { field: 'status', label: 'Trạng thái', kind: 'status', options: LEAD_STATUS },
    ],
    fields: [
      { type: 'select', name: 'status', label: 'Trạng thái xử lý', options: LEAD_STATUS, half: true },
      { type: 'select', name: 'service', label: 'Dịch vụ', options: SERVICE_OPTIONS, half: true },
      { type: 'text', name: 'name', label: 'Họ tên', required: true, half: true },
      { type: 'text', name: 'phone', label: 'Số điện thoại', required: true, half: true },
      { type: 'text', name: 'company', label: 'Công ty', half: true },
      { type: 'email', name: 'email', label: 'Email', half: true },
      { type: 'heading', label: 'Thông tin mục tiêu' },
      { type: 'text', name: 'details.targetType', label: 'Loại hình mục tiêu', half: true },
      { type: 'text', name: 'details.address', label: 'Địa chỉ / khu vực', half: true },
      { type: 'number', name: 'details.posts', label: 'Số chốt', half: true },
      { type: 'number', name: 'details.shifts', label: 'Số ca/ngày', half: true },
      { type: 'date', name: 'details.startDate', label: 'Ngày bắt đầu', half: true },
      { type: 'text', name: 'details.duration', label: 'Thời hạn hợp đồng', half: true },
      { type: 'textarea', name: 'message', label: 'Ghi chú của khách', rows: 3 },
      { type: 'repeater', name: 'internalNotes', label: 'Ghi chú nội bộ', titleField: 'note', addLabel: '+ Thêm ghi chú', fields: [{ type: 'textarea', name: 'note', label: 'Ghi chú' }] },
      { type: 'heading', label: 'Nguồn truy cập', help: 'Tự ghi nhận – cho biết khách đến từ quảng cáo nào.' },
      { type: 'info', name: 'tracking.page', label: 'Trang gửi form' },
      { type: 'info', name: 'tracking.utmSource', label: 'Nguồn (utm_source)' },
      { type: 'info', name: 'tracking.utmCampaign', label: 'Chiến dịch' },
      { type: 'info', name: 'tracking.utmTerm', label: 'Từ khóa' },
      { type: 'info', name: 'tracking.gclid', label: 'Mã nhấp Google (gclid)' },
      { type: 'info', name: 'tracking.landingPage', label: 'Trang đích đầu tiên' },
    ],
  },
  {
    key: 'ung-vien',
    slug: 'applications',
    label: 'Hồ sơ ứng viên',
    singular: 'hồ sơ',
    icon: 'id-card',
    group: 'customers',
    roles: ['hr'],
    description: 'Ứng viên nộp hồ sơ trên trang tuyển dụng.',
    titleField: 'name',
    searchFields: ['name', 'phone'],
    defaultSort: '-createdAt',
    canCreate: false,
    columns: [
      { field: 'name', label: 'Ứng viên' },
      { field: 'phone', label: 'Số điện thoại' },
      { field: 'area', label: 'Khu vực' },
      { field: 'createdAt', label: 'Ngày nộp', kind: 'date' },
      { field: 'status', label: 'Trạng thái', kind: 'status', options: APP_STATUS },
    ],
    fields: [
      { type: 'select', name: 'status', label: 'Trạng thái', options: APP_STATUS, half: true },
      { type: 'relation', name: 'job', label: 'Vị trí ứng tuyển', relationTo: 'jobs', titleField: 'title' },
      { type: 'text', name: 'name', label: 'Họ tên', required: true, half: true },
      { type: 'text', name: 'phone', label: 'Số điện thoại', required: true, half: true },
      { type: 'number', name: 'birthYear', label: 'Năm sinh', half: true },
      { type: 'text', name: 'area', label: 'Khu vực mong muốn', half: true },
      { type: 'number', name: 'height', label: 'Chiều cao (cm)', half: true },
      { type: 'number', name: 'weight', label: 'Cân nặng (kg)', half: true },
      { type: 'textarea', name: 'message', label: 'Lời nhắn', rows: 3 },
      { type: 'file', name: 'cv', label: 'File CV', relationTo: 'cv-files' },
      { type: 'textarea', name: 'hrNotes', label: 'Ghi chú của nhân sự', rows: 3 },
    ],
  },
  {
    key: 'nguoi-dung',
    slug: 'users',
    label: 'Người dùng',
    singular: 'người dùng',
    icon: 'users',
    group: 'system',
    roles: ['admin'],
    description: 'Tài khoản đăng nhập trang quản trị.',
    titleField: 'email',
    searchFields: ['email', 'name'],
    columns: [
      { field: 'name', label: 'Họ tên' },
      { field: 'email', label: 'Email' },
      { field: 'roles', label: 'Vai trò', kind: 'options', options: [] },
    ],
    fields: [
      { type: 'text', name: 'name', label: 'Họ tên' },
      { type: 'email', name: 'email', label: 'Email đăng nhập', required: true },
      { type: 'password', name: 'password', label: 'Mật khẩu', help: 'Để trống nếu không đổi. Tối thiểu 8 ký tự.' },
      {
        type: 'multiselect',
        name: 'roles',
        label: 'Vai trò',
        options: [
          { label: 'Quản trị (toàn quyền)', value: 'admin' },
          { label: 'Biên tập nội dung', value: 'editor' },
          { label: 'Kinh doanh (yêu cầu báo giá)', value: 'sales' },
          { label: 'Nhân sự (tuyển dụng)', value: 'hr' },
        ],
      },
    ],
  },
]

export const getCollection = (key: string) => COLLECTIONS.find((c) => c.key === key)

export const canAccess = (roles: string[] | undefined, def: { roles: Role[] }) =>
  Boolean(roles?.includes('admin') || def.roles.some((r) => roles?.includes(r)))

export { yesNo }
