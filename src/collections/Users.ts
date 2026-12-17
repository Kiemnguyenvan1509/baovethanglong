import type { CollectionConfig } from 'payload'
import { adminFieldOnly, hasRole, isAdmin } from '../access'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Người dùng', plural: 'Người dùng' },
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['name', 'email', 'roles'],
    group: 'Hệ thống',
  },
  auth: {
    maxLoginAttempts: 5,
    lockTime: 15 * 60 * 1000,
  },
  access: {
    // Cho phép tạo tài khoản đầu tiên khi hệ thống chưa có người dùng; sau đó chỉ quản trị tạo
    create: async ({ req }) => {
      if (hasRole(req.user as never)) return true
      const { totalDocs } = await req.payload.count({ collection: 'users', overrideAccess: true })
      return totalDocs === 0
    },
    read: ({ req }) => {
      if (!req.user) return false
      if (hasRole(req.user as never)) return true
      return { id: { equals: req.user.id } }
    },
    update: ({ req }) => {
      if (!req.user) return false
      if (hasRole(req.user as never)) return true
      return { id: { equals: req.user.id } }
    },
    delete: isAdmin,
  },
  fields: [
    { name: 'name', label: 'Họ tên', type: 'text' },
    {
      name: 'roles',
      label: 'Vai trò',
      type: 'select',
      hasMany: true,
      defaultValue: ['admin'],
      required: true,
      saveToJWT: true,
      access: { update: adminFieldOnly },
      options: [
        { label: 'Quản trị (toàn quyền)', value: 'admin' },
        { label: 'Biên tập nội dung', value: 'editor' },
        { label: 'Kinh doanh (lead báo giá)', value: 'sales' },
        { label: 'Nhân sự (tuyển dụng)', value: 'hr' },
      ],
    },
  ],
}
