import type { GlobalConfig } from 'payload'
import { anyone, isAdmin } from '../access'
import { revalidateLayout } from '../hooks/revalidate'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Cài đặt website',
  admin: { group: 'Hệ thống' },
  access: { read: anyone, update: isAdmin },
  hooks: { afterChange: [revalidateLayout] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Doanh nghiệp',
          fields: [
            {
              name: 'legalName',
              label: 'Tên pháp lý đầy đủ',
              type: 'text',
              defaultValue: 'Công ty Cổ phần Giải pháp Công nghệ Bảo vệ Thăng Long',
            },
            { name: 'brandName', label: 'Tên thương hiệu', type: 'text', defaultValue: 'Bảo Vệ Thăng Long' },
            { name: 'tagline', label: 'Khẩu hiệu', type: 'text', defaultValue: 'An toàn của bạn – Danh dự của chúng tôi' },
            {
              type: 'row',
              fields: [
                { name: 'taxCode', label: 'Mã số thuế', type: 'text' },
                { name: 'licenseNumber', label: 'Số giấy phép ANTT', type: 'text', defaultValue: '109/GCN-C01' },
              ],
            },
            {
              name: 'address',
              label: 'Địa chỉ',
              type: 'text',
              defaultValue: '160/7/10 Đường số 4, P. An Hội Đông, TP.HCM',
            },
            {
              name: 'mapEmbedUrl',
              label: 'Link nhúng Google Maps',
              type: 'text',
              admin: { description: 'Google Maps → Chia sẻ → Nhúng bản đồ → copy giá trị src.' },
            },
            {
              type: 'row',
              fields: [
                { name: 'latitude', label: 'Vĩ độ', type: 'number' },
                { name: 'longitude', label: 'Kinh độ', type: 'number' },
              ],
            },
            { name: 'workingHours', label: 'Giờ làm việc', type: 'text', defaultValue: 'Phục vụ 24/7, kể cả ngày lễ' },
            { name: 'foundedYear', label: 'Năm thành lập', type: 'number' },
          ],
        },
        {
          label: 'Liên hệ',
          fields: [
            {
              name: 'hotlines',
              label: 'Hotline',
              type: 'array',
              minRows: 1,
              defaultValue: [{ number: '0981165566' }, { number: '0968220009' }],
              fields: [{ name: 'number', label: 'Số điện thoại (không dấu cách)', type: 'text', required: true }],
            },
            { name: 'email', label: 'Email', type: 'email', defaultValue: 'thanglong.gpcn.bca@gmail.com' },
            { name: 'zaloPhone', label: 'Số Zalo', type: 'text', defaultValue: '0981165566' },
            {
              name: 'facebookUrl',
              label: 'Facebook',
              type: 'text',
              defaultValue: 'https://www.facebook.com/profile.php?id=61577628980749',
            },
            { name: 'profilePdf', label: 'Hồ sơ năng lực (PDF)', type: 'upload', relationTo: 'media' },
          ],
        },
        {
          label: 'Số liệu & cam kết',
          fields: [
            {
              name: 'stats',
              label: 'Số liệu thống kê (trang chủ)',
              type: 'array',
              maxRows: 4,
              admin: { description: 'Chỉ nhập số liệu thật. Hiển thị dạng chữ nên không bao giờ hiện "0".' },
              defaultValue: [
                { value: '15+', label: 'Năm kinh nghiệm' },
                { value: '2.000+', label: 'Nhân sự' },
                { value: '1.000+', label: 'Khách hàng' },
                { value: '100%', label: 'Đề xuất trên Facebook' },
              ],
              fields: [
                { name: 'value', label: 'Giá trị', type: 'text', required: true },
                { name: 'label', label: 'Mô tả', type: 'text', required: true },
              ],
            },
            {
              name: 'responseTime',
              label: 'Cam kết thời gian phản hồi',
              type: 'text',
              defaultValue: '30 phút',
            },
            {
              name: 'licenses',
              label: 'Giấy phép & chứng nhận',
              type: 'array',
              fields: [
                { name: 'title', label: 'Tên giấy tờ', type: 'text', required: true },
                { name: 'description', label: 'Mô tả', type: 'text' },
                { name: 'image', label: 'Ảnh scan', type: 'upload', relationTo: 'media' },
              ],
            },
          ],
        },
        {
          label: 'Thông báo',
          fields: [
            {
              name: 'quoteEmails',
              label: 'Email nhận lead báo giá',
              type: 'array',
              fields: [{ name: 'email', type: 'email', required: true }],
            },
            {
              name: 'applicationEmails',
              label: 'Email nhận hồ sơ ứng viên',
              type: 'array',
              fields: [{ name: 'email', type: 'email', required: true }],
            },
            {
              name: 'zaloEnabled',
              label: 'Gửi thông báo qua Zalo OA',
              type: 'checkbox',
              defaultValue: true,
              admin: { description: 'Cần cấu hình ZALO_OA_ACCESS_TOKEN và ZALO_OA_RECIPIENT_IDS trong .env.' },
            },
          ],
        },
      ],
    },
  ],
}
