import type { CollectionConfig } from 'payload'
import { anyone, isEditor } from '../access'
import { slugField } from '../fields/slug'
import { revalidateHooks } from '../hooks/revalidate'

export const SERVICE_ICONS = [
  { label: 'Tòa nhà', value: 'building-2' },
  { label: 'Sự kiện', value: 'calendar-check' },
  { label: 'Xe tải', value: 'truck' },
  { label: 'Ngân hàng', value: 'landmark' },
  { label: 'Vệ sĩ', value: 'user-check' },
  { label: 'Đào tạo', value: 'graduation-cap' },
  { label: 'Khiên', value: 'shield-check' },
]

export const Services: CollectionConfig = {
  slug: 'services',
  labels: { singular: 'Dịch vụ', plural: 'Dịch vụ' },
  admin: {
    useAsTitle: 'title',
    // Nút 'Xem trước' mở trang trên website
    preview: (doc) => (doc?.slug ? `${process.env.NEXT_PUBLIC_SITE_URL || ''}/dich-vu/${doc.slug}` : null),
    defaultColumns: ['title', 'slug', 'order'],
    group: 'Nội dung',
  },
  defaultSort: 'order',
  access: { read: anyone, create: isEditor, update: isEditor, delete: isEditor },
  hooks: revalidateHooks((doc) => ['/', '/dich-vu', `/dich-vu/${doc.slug}`]),
  fields: [
    { name: 'title', label: 'Tên dịch vụ', type: 'text', required: true },
    slugField(),
    {
      name: 'order',
      label: 'Thứ tự hiển thị',
      type: 'number',
      defaultValue: 0,
      admin: { position: 'sidebar' },
    },
    {
      name: 'icon',
      label: 'Biểu tượng',
      type: 'select',
      options: SERVICE_ICONS,
      defaultValue: 'shield-check',
      admin: { position: 'sidebar' },
    },
    {
      name: 'shortDescription',
      label: 'Mô tả ngắn (thẻ dịch vụ)',
      type: 'textarea',
      required: true,
      maxLength: 220,
    },
    { name: 'heroImage', label: 'Ảnh đại diện', type: 'upload', relationTo: 'media' },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Nội dung',
          fields: [
            { name: 'intro', label: 'Đoạn giới thiệu', type: 'textarea' },
            {
              name: 'audiences',
              label: 'Đối tượng phục vụ',
              type: 'array',
              fields: [{ name: 'label', label: 'Đối tượng', type: 'text', required: true }],
            },
            {
              name: 'scope',
              label: 'Phạm vi công việc',
              type: 'array',
              fields: [{ name: 'item', label: 'Hạng mục', type: 'text', required: true }],
            },
            {
              name: 'process',
              label: 'Quy trình triển khai',
              type: 'array',
              fields: [
                { name: 'title', label: 'Bước', type: 'text', required: true },
                { name: 'description', label: 'Mô tả', type: 'textarea' },
              ],
            },
            {
              name: 'equipment',
              label: 'Trang thiết bị',
              type: 'array',
              fields: [{ name: 'label', label: 'Thiết bị', type: 'text', required: true }],
            },
            {
              name: 'standards',
              label: 'Tiêu chuẩn nhân sự',
              type: 'array',
              fields: [
                { name: 'value', label: 'Giá trị (vd: 1m65+)', type: 'text', required: true },
                { name: 'label', label: 'Mô tả', type: 'text', required: true },
              ],
            },
            {
              name: 'pricingFactors',
              label: 'Chi phí phụ thuộc vào',
              type: 'array',
              fields: [
                { name: 'title', label: 'Yếu tố', type: 'text', required: true },
                { name: 'description', label: 'Giải thích', type: 'textarea' },
              ],
            },
            { name: 'content', label: 'Nội dung chi tiết (bài viết)', type: 'richText' },
          ],
        },
        {
          label: 'Câu hỏi thường gặp',
          fields: [
            {
              name: 'faq',
              label: 'FAQ',
              type: 'array',
              fields: [
                { name: 'question', label: 'Câu hỏi', type: 'text', required: true },
                { name: 'answer', label: 'Trả lời', type: 'textarea', required: true },
              ],
            },
          ],
        },
        {
          label: 'Hình ảnh',
          fields: [
            {
              name: 'gallery',
              label: 'Ảnh triển khai thực tế',
              type: 'upload',
              relationTo: 'media',
              hasMany: true,
            },
          ],
        },
      ],
    },
  ],
}
