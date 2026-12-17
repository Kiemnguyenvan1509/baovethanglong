import type { Metadata } from 'next'
import { requireUser } from '@/admin/server'
import { AccountForm } from './AccountForm'

export const metadata: Metadata = { title: 'Tài khoản' }

const ROLE_LABEL: Record<string, string> = { admin: 'Quản trị', editor: 'Biên tập nội dung', sales: 'Kinh doanh', hr: 'Nhân sự' }

export default async function AccountPage() {
  const { user } = await requireUser()
  return <AccountForm name={user.name ?? ''} email={user.email} roles={user.roles.map((r) => ROLE_LABEL[r] ?? r)} isAdmin={user.roles.includes('admin')} />
}
