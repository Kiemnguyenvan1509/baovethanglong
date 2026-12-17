import type { Metadata } from 'next'
import Link from 'next/link'
import { COLLECTIONS, canAccess } from '@/admin/schema'
import { listCountFor, requireUser } from '@/admin/server'
import { AdminIcon } from '@/admin/ui/Icons'
import { Topbar } from '@/admin/ui/Shell'

export const metadata: Metadata = { title: 'Bảng điều khiển' }

const initials = (s: string) =>
  s
    .split(/\s+/)
    .filter(Boolean)
    .slice(-2)
    .map((w) => w[0]?.toUpperCase())
    .join('')

export default async function Dashboard() {
  const { user, payload, fullUser } = await requireUser()
  const isAdmin = user.roles.includes('admin')
  const isEditor = isAdmin || user.roles.includes('editor')

  const order = ['lead', 'ung-vien', 'dich-vu', 'linh-vuc', 'du-an', 'tin-tuc', 'tuyen-dung', 'nhan-xet', 'logo-khach-hang', 'danh-muc-tin']
  const defs = order.map((k) => COLLECTIONS.find((c) => c.key === k)!).filter((d) => canAccess(user.roles, d))
  const counts = await Promise.all(defs.map((d) => listCountFor(payload, d, fullUser)))
  const newCount = async (slug: 'quote-requests' | 'applications') =>
    (await payload.count({ collection: slug, where: { status: { equals: 'new' } }, user: fullUser, overrideAccess: false }).catch(() => ({ totalDocs: 0 }))).totalDocs
  const [newLeads, newApps] = await Promise.all([
    defs.some((d) => d.key === 'lead') ? newCount('quote-requests') : 0,
    defs.some((d) => d.key === 'ung-vien') ? newCount('applications') : 0,
  ])
  const mediaCount = isEditor ? (await payload.count({ collection: 'media', user: fullUser, overrideAccess: false }).catch(() => ({ totalDocs: 0 }))).totalDocs : 0

  type Tile = { href: string; title: string; desc: string; icon: string; chip?: string; alert?: boolean }
  const tiles: Tile[] = [
    ...(isAdmin ? [{ href: '/admin/thong-tin-cong-ty', title: 'Thông tin công ty', desc: 'Tên công ty, hotline, địa chỉ, số liệu, giấy phép.', icon: 'building' }] : []),
    ...defs.map((d, i) => {
      const isNew = d.key === 'lead' ? newLeads : d.key === 'ung-vien' ? newApps : 0
      return {
        href: `/admin/${d.key}`,
        title: d.label,
        desc: d.description,
        icon: d.icon,
        chip: isNew ? `${isNew} mới` : `${counts[i]} mục`,
        alert: isNew > 0,
      }
    }),
    ...(isEditor ? [{ href: '/admin/thu-vien-anh', title: 'Thư viện ảnh', desc: 'Tải ảnh, sửa mô tả, thay hoặc xóa ảnh.', icon: 'image', chip: `${mediaCount} ảnh` }] : []),
  ]

  const name = user.name || user.email
  return (
    <>
      <Topbar crumbs={[{ label: 'Bảng điều khiển' }]} initials={initials(name)}>
        <a href="/" target="_blank" rel="noopener noreferrer" className="btn-secondary">
          Xem website ↗
        </a>
      </Topbar>
      <main className="mx-auto w-full max-w-[1200px] p-4 md:p-8">
        <div className="mb-8 flex flex-col gap-1">
          <h1 className="text-h1 font-bold">Xin chào, {name}</h1>
          <p className="text-body text-muted">Chọn mục cần cập nhật bên dưới. Bấm Lưu là website thay đổi ngay.</p>
        </div>
        <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
          {tiles.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              className="group card flex flex-col gap-4 p-4 transition-colors duration-150 hover:border-brand-red md:p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-control bg-brand-red-tint text-brand-red">
                  <AdminIcon name={t.icon} className="size-5" />
                </span>
                {t.chip && (
                  <span className={`chip tabular-nums ${t.alert ? 'bg-brand-red text-white' : 'bg-surface text-muted'}`}>{t.chip}</span>
                )}
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="truncate text-title font-semibold group-hover:text-brand-red">{t.title}</h2>
                <p className="hidden min-h-10 text-label font-normal text-muted sm:line-clamp-2">{t.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </>
  )
}
