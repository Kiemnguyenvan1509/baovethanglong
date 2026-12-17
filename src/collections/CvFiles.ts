import path from 'path'
import type { CollectionConfig } from 'payload'
import { isAdmin, isHR } from '../access'

/**
 * File CV lưu ngoài thư mục public; chỉ HR/Admin đã đăng nhập mới tải được
 * (Payload kiểm tra quyền `read` khi phục vụ /api/cv-files/file/...).
 */
export const CvFiles: CollectionConfig = {
  slug: 'cv-files',
  labels: { singular: 'File CV', plural: 'File CV' },
  admin: { group: 'Tuyển dụng', hidden: ({ user }) => !user },
  access: { create: isHR, read: isHR, update: isHR, delete: isAdmin },
  upload: {
    // Đường dẫn tính từ thư mục chạy app (cwd) – hoạt động cả khi dev và khi build standalone
    staticDir: path.resolve(process.cwd(), 'private/cv-files'),
    mimeTypes: [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'image/jpeg',
      'image/png',
      'image/webp',
      'image/heic',
    ],
  },
  fields: [],
}
