import { COLLECTIONS, canAccess } from '@/admin/schema'
import { requireUser } from '@/admin/server'
import { Shell, type NavGroup } from '@/admin/ui/Shell'

export const dynamic = 'force-dynamic'

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const { user, payload, fullUser } = await requireUser()
  const can = (key: string) => {
    const def = COLLECTIONS.find((c) => c.key === key)
    return def ? canAccess(user.roles, def) : false
  }
  const isEditor = user.roles.includes('admin') || user.roles.includes('editor')

  // Số mục "mới" để hiện chấm đỏ trên menu
  const countNew = async (slug: 'quote-requests' | 'applications') => {
    try {
      return (await payload.count({ collection: slug, where: { status: { equals: 'new' } }, user: fullUser, overrideAccess: false })).totalDocs
    } catch {
      return 0
    }
  }
  const [newLeads, newApps] = await Promise.all([can('lead') ? countNew('quote-requests') : 0, can('ung-vien') ? countNew('applications') : 0])

  const item = (key: string) => {
    const d = COLLECTIONS.find((c) => c.key === key)!
    return { href: `/admin/${d.key}`, label: d.label, icon: d.icon }
  }
  const nav: NavGroup[] = [
    { items: [{ href: '/admin', label: 'Bảng điều khiển', icon: 'home' }] },
    {
      label: 'Nội dung website',
      items: ['dich-vu', 'linh-vuc', 'du-an', 'tin-tuc', 'danh-muc-tin', 'nhan-xet', 'logo-khach-hang', 'tuyen-dung'].filter(can).map(item),
    },
    {
      label: 'Khách hàng',
      items: [
        ...(can('lead') ? [{ ...item('lead'), badge: newLeads }] : []),
        ...(can('ung-vien') ? [{ ...item('ung-vien'), badge: newApps }] : []),
      ],
    },
    { label: 'Ảnh', items: isEditor ? [{ href: '/admin/thu-vien-anh', label: 'Thư viện ảnh', icon: 'image' }] : [] },
    {
      label: 'Cài đặt',
      items: [
        ...(user.roles.includes('admin') ? [{ href: '/admin/thong-tin-cong-ty', label: 'Thông tin công ty', icon: 'building' }] : []),
        ...(can('nguoi-dung') ? [item('nguoi-dung')] : []),
        { href: '/admin/tai-khoan', label: 'Tài khoản', icon: 'account' },
      ],
    },
  ].filter((g) => g.items.length > 0)

  return (
    <Shell nav={nav} user={{ name: user.name, email: user.email }}>
      {children}
    </Shell>
  )
}
