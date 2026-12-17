import type { CollectionConfig } from 'payload'
import { hasRole, isAdmin, isSales } from '../access'
import { SERVICE_OPTIONS } from '../lib/constants'
import { notifyNewQuote } from '../lib/notify'

export { SERVICE_OPTIONS }

const LEAD_STATUSES = [
  { label: '🆕 Mới', value: 'new' },
  { label: '📞 Đã liên hệ', value: 'contacted' },
  { label: '🔍 Đã khảo sát', value: 'surveyed' },
  { label: '📄 Đã báo giá', value: 'quoted' },
  { label: '✅ Thắng', value: 'won' },
  { label: '❌ Thua', value: 'lost' },
]

export const QuoteRequests: CollectionConfig = {
  slug: 'quote-requests',
  labels: { singular: 'Yêu cầu báo giá', plural: 'Lead báo giá' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'phone', 'service', 'kind', 'status', 'createdAt'],
    listSearchableFields: ['name', 'phone', 'email', 'company'],
    group: 'Khách hàng tiềm năng',
  },
  defaultSort: '-createdAt',
  // Website tạo bản ghi qua Server Action (overrideAccess) nên public không có quyền create trực tiếp
  access: {
    create: isSales,
    read: isSales,
    update: isSales,
    delete: isAdmin,
  },
  hooks: {
    afterChange: [
      ({ doc, operation, req }) => {
        if (operation === 'create' && !req.context?.skipNotify) {
          void notifyNewQuote(req.payload, doc).catch((err) =>
            req.payload.logger.error({ err }, 'Gửi thông báo lead thất bại'),
          )
        }
        return doc
      },
    ],
  },
  fields: [
    {
      name: 'status',
      label: 'Trạng thái',
      type: 'select',
      defaultValue: 'new',
      options: LEAD_STATUSES,
      index: true,
      admin: { position: 'sidebar' },
    },
    {
      name: 'assignee',
      label: 'Người phụ trách',
      type: 'relationship',
      relationTo: 'users',
      admin: { position: 'sidebar' },
    },
    {
      name: 'kind',
      label: 'Nguồn form',
      type: 'select',
      defaultValue: 'quote',
      options: [
        { label: 'Báo giá chi tiết', value: 'quote' },
        { label: 'Báo giá nhanh', value: 'quick' },
        { label: 'Liên hệ', value: 'contact' },
      ],
      admin: { position: 'sidebar', readOnly: true },
    },
    { name: 'service', label: 'Dịch vụ', type: 'select', options: SERVICE_OPTIONS },
    {
      type: 'row',
      fields: [
        { name: 'name', label: 'Họ tên', type: 'text', required: true },
        { name: 'phone', label: 'Số điện thoại', type: 'text', required: true },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'company', label: 'Công ty', type: 'text' },
        { name: 'email', label: 'Email', type: 'email' },
      ],
    },
    {
      name: 'contactPreference',
      label: 'Kênh liên hệ ưu tiên',
      type: 'select',
      options: [
        { label: 'Gọi điện', value: 'phone' },
        { label: 'Zalo', value: 'zalo' },
        { label: 'Email', value: 'email' },
      ],
    },
    {
      name: 'details',
      label: 'Thông tin mục tiêu',
      type: 'group',
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'targetType', label: 'Loại hình mục tiêu', type: 'text' },
            { name: 'address', label: 'Địa chỉ / khu vực', type: 'text' },
          ],
        },
        {
          type: 'row',
          fields: [
            { name: 'posts', label: 'Số chốt', type: 'number' },
            { name: 'shifts', label: 'Số ca/ngày', type: 'number' },
            { name: 'startDate', label: 'Ngày bắt đầu', type: 'date' },
            { name: 'duration', label: 'Thời hạn hợp đồng', type: 'text' },
          ],
        },
      ],
    },
    { name: 'message', label: 'Ghi chú của khách', type: 'textarea' },
    {
      name: 'internalNotes',
      label: 'Ghi chú nội bộ',
      type: 'array',
      fields: [
        { name: 'note', label: 'Ghi chú', type: 'textarea', required: true },
        {
          name: 'at',
          label: 'Thời điểm',
          type: 'date',
          defaultValue: () => new Date().toISOString(),
          admin: { date: { pickerAppearance: 'dayAndTime' } },
        },
      ],
    },
    {
      name: 'tracking',
      label: 'Nguồn truy cập',
      type: 'group',
      admin: { condition: (_, __, { user }) => hasRole(user as never, 'sales') },
      fields: [
        { name: 'page', label: 'Trang gửi', type: 'text', admin: { readOnly: true } },
        { name: 'utmSource', type: 'text', admin: { readOnly: true } },
        { name: 'utmMedium', type: 'text', admin: { readOnly: true } },
        { name: 'utmCampaign', type: 'text', admin: { readOnly: true } },
        { name: 'utmTerm', label: 'Từ khóa (utm_term)', type: 'text', admin: { readOnly: true } },
        { name: 'gclid', label: 'Google Click ID (gclid/gbraid/wbraid)', type: 'text', admin: { readOnly: true } },
        { name: 'landingPage', label: 'Trang đích đầu tiên', type: 'text', admin: { readOnly: true } },
        { name: 'referrer', label: 'Nguồn giới thiệu', type: 'text', admin: { readOnly: true } },
      ],
    },
    {
      name: 'consent',
      label: 'Đồng ý chính sách bảo mật',
      type: 'checkbox',
      admin: { readOnly: true, position: 'sidebar' },
    },
  ],
}
