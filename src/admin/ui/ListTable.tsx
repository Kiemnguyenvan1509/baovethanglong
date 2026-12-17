'use client'

/* eslint-disable @next/next/no-img-element */
import { ImageOff, Inbox, Search } from 'lucide-react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { deleteDocsAction } from '@/admin/actions'
import { ConfirmDialog } from './Dialog'
import { useToast } from './Shell'

export type Cell = { text?: string; badge?: 'on' | 'off'; status?: string }
export type Row = { id: string; title: string; image?: string; cells: Cell[]; publicUrl: string | null }

const STATUS_TONE: Record<string, string> = {
  new: 'bg-brand-red-tint text-brand-red',
  contacted: 'bg-[#eef2ff] text-[#3730a3]',
  called: 'bg-[#eef2ff] text-[#3730a3]',
  surveyed: 'bg-[#fffbeb] text-[#92400e]',
  interview: 'bg-[#fffbeb] text-[#92400e]',
  quoted: 'bg-[#f5f3ff] text-[#5b21b6]',
  won: 'bg-success-tint text-success',
  hired: 'bg-success-tint text-success',
  lost: 'bg-surface text-muted',
  rejected: 'bg-surface text-muted',
}

function CellView({ c }: { c: Cell }) {
  if (c.badge) return <span className={`chip ${c.badge === 'on' ? 'bg-success-tint text-success' : 'bg-surface text-muted'}`}>{c.badge === 'on' ? 'Đang hiện' : 'Đang ẩn'}</span>
  if (c.status !== undefined) return <span className={`chip ${STATUS_TONE[c.status] ?? 'bg-surface text-muted'}`}>{c.text}</span>
  return <span className="text-body text-muted tabular-nums">{c.text}</span>
}

export function ListTable(p: {
  collectionKey: string
  singular: string
  rows: Row[]
  headers: string[]
  hasImage: boolean
  titleLabel: string
  q: string
  page: number
  totalPages: number
  total: number
  perPage: number
  canCreate: boolean
}) {
  const router = useRouter()
  const pathname = usePathname()
  const toast = useToast()
  const [q, setQ] = useState(p.q)
  const [sel, setSel] = useState<string[]>([])
  const [confirm, setConfirm] = useState<string[] | null>(null)
  const [busy, setBusy] = useState(false)

  // Tìm kiếm khi gõ (chờ 350ms)
  useEffect(() => {
    if (q === p.q) return
    const t = setTimeout(() => router.replace(q ? `${pathname}?q=${encodeURIComponent(q)}` : pathname), 350)
    return () => clearTimeout(t)
  }, [q, p.q, pathname, router])

  // Bỏ chọn khi danh sách thay đổi (đổi trang, tìm kiếm, sau khi xóa)
  const [rows, setRows] = useState(p.rows)
  if (rows !== p.rows) {
    setRows(p.rows)
    setSel([])
  }

  const allOn = p.rows.length > 0 && sel.length === p.rows.length
  const toggle = (id: string) => setSel((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))

  const doDelete = async () => {
    if (!confirm) return
    setBusy(true)
    const r = await deleteDocsAction(p.collectionKey, confirm)
    setBusy(false)
    setConfirm(null)
    if (!r.ok) return toast(r.error, 'error')
    toast(`Đã xóa ${r.deleted} ${p.singular}`)
    router.refresh()
  }

  const href = (page: number) => `${pathname}?${new URLSearchParams({ ...(p.q ? { q: p.q } : {}), trang: String(page) })}`
  const from = (p.page - 1) * p.perPage + 1
  const to = Math.min(p.page * p.perPage, p.total)

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative w-full max-w-sm">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" aria-hidden />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Tìm theo tên…" aria-label="Tìm theo tên" className="input pl-9" />
        </div>
        {sel.length > 0 && (
          <div className="flex items-center gap-3 rounded-control border border-line bg-card px-4 py-2">
            <span className="text-label font-semibold tabular-nums">Đã chọn {sel.length}</span>
            <span className="text-line">–</span>
            <button type="button" onClick={() => setConfirm(sel)} className="text-label font-semibold text-brand-red hover:underline">
              Xóa
            </button>
          </div>
        )}
      </div>

      {p.rows.length === 0 ? (
        <div className="card flex flex-col items-center gap-3 px-6 py-14 text-center">
          <span className="flex size-12 items-center justify-center rounded-full bg-brand-red-tint text-brand-red">
            <Inbox className="size-6" />
          </span>
          <p className="text-title font-semibold">{p.q ? 'Không tìm thấy mục nào' : 'Chưa có mục nào'}</p>
          {p.canCreate && !p.q && (
            <Link href={`/admin/${p.collectionKey}/new`} className="btn-primary">
              + Tạo mục đầu tiên
            </Link>
          )}
        </div>
      ) : (
        <>
          {/* Desktop: bảng */}
          <section className="card hidden overflow-hidden md:block">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-line bg-surface">
                    <th className="w-12 py-3 pr-2 pl-6">
                      <input type="checkbox" aria-label="Chọn tất cả" checked={allOn} onChange={() => setSel(allOn ? [] : p.rows.map((r) => r.id))} className="size-4 accent-[#D71920]" />
                    </th>
                    {p.hasImage && <th className="w-16 px-2 py-3 text-small font-medium text-muted">Ảnh</th>}
                    <th className="px-3 py-3 text-small font-medium text-muted">{p.titleLabel}</th>
                    {p.headers.map((h) => (
                      <th key={h} className="px-3 py-3 text-small font-medium text-muted">
                        {h}
                      </th>
                    ))}
                    <th className="py-3 pr-6 pl-3 text-right text-small font-medium text-muted">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {p.rows.map((r) => (
                    <tr key={r.id} className={`transition-colors hover:bg-surface ${sel.includes(r.id) ? 'bg-brand-red-tint/50' : ''}`}>
                      <td className="py-3 pr-2 pl-6">
                        <input type="checkbox" aria-label={`Chọn ${r.title}`} checked={sel.includes(r.id)} onChange={() => toggle(r.id)} className="size-4 accent-[#D71920]" />
                      </td>
                      {p.hasImage && (
                        <td className="px-2 py-3">
                          {r.image ? (
                            <img src={r.image} alt="" className="size-10 rounded-sm border border-line object-cover" />
                          ) : (
                            <span className="flex size-10 items-center justify-center rounded-sm bg-surface text-muted">
                              <ImageOff className="size-4" />
                            </span>
                          )}
                        </td>
                      )}
                      <td className="max-w-[340px] px-3 py-3">
                        <Link href={`/admin/${p.collectionKey}/${r.id}`} className="line-clamp-2 text-body font-semibold hover:text-brand-red">
                          {r.title}
                        </Link>
                      </td>
                      {r.cells.map((c, i) => (
                        <td key={i} className="px-3 py-3">
                          <CellView c={c} />
                        </td>
                      ))}
                      <td className="py-3 pr-6 pl-3 text-right">
                        <div className="inline-flex items-center gap-4">
                          {r.publicUrl && (
                            <a href={r.publicUrl} target="_blank" rel="noopener noreferrer" className="text-label text-muted hover:text-ink" title="Xem trên website">
                              Xem ↗
                            </a>
                          )}
                          <Link href={`/admin/${p.collectionKey}/${r.id}`} className="text-label font-semibold hover:underline">
                            Sửa
                          </Link>
                          <button type="button" onClick={() => setConfirm([r.id])} className="text-label font-semibold text-brand-red hover:underline">
                            Xóa
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Mobile: thẻ */}
          <div className="flex flex-col gap-3 md:hidden">
            {p.rows.map((r) => (
              <div key={r.id} className="card flex gap-3 p-3">
                <input type="checkbox" aria-label={`Chọn ${r.title}`} checked={sel.includes(r.id)} onChange={() => toggle(r.id)} className="mt-1 size-5 shrink-0 accent-[#D71920]" />
                {p.hasImage &&
                  (r.image ? (
                    <img src={r.image} alt="" className="size-16 shrink-0 rounded-sm object-cover" />
                  ) : (
                    <span className="flex size-16 shrink-0 items-center justify-center rounded-sm bg-surface text-muted">
                      <ImageOff className="size-5" />
                    </span>
                  ))}
                <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                  <Link href={`/admin/${p.collectionKey}/${r.id}`} className="line-clamp-2 text-label font-semibold">
                    {r.title}
                  </Link>
                  <div className="flex flex-wrap items-center gap-2">
                    {r.cells.map((c, i) => (
                      <CellView key={i} c={c} />
                    ))}
                  </div>
                  <div className="mt-1 flex gap-4">
                    <Link href={`/admin/${p.collectionKey}/${r.id}`} className="inline-flex min-h-9 items-center text-label font-semibold">
                      Sửa
                    </Link>
                    <button type="button" onClick={() => setConfirm([r.id])} className="inline-flex min-h-9 items-center text-label font-semibold text-brand-red">
                      Xóa
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 text-label text-muted">
            <span className="tabular-nums">
              {from}–{to} / {p.total}
            </span>
            {p.totalPages > 1 && (
              <div className="flex gap-1">
                {Array.from({ length: p.totalPages }, (_, i) => i + 1).map((n) => (
                  <Link
                    key={n}
                    href={href(n)}
                    aria-current={n === p.page ? 'page' : undefined}
                    className={`flex size-9 items-center justify-center rounded-control font-semibold ${n === p.page ? 'bg-brand-black text-white' : 'border border-line bg-card hover:border-line-hover'}`}
                  >
                    {n}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </>
      )}

      <ConfirmDialog
        open={Boolean(confirm)}
        title={confirm && confirm.length > 1 ? `Xóa ${confirm.length} ${p.singular}?` : `Xóa ${p.singular} này?`}
        message="Thao tác này không hoàn tác được. Nội dung sẽ biến mất khỏi website ngay."
        busy={busy}
        onConfirm={doDelete}
        onClose={() => setConfirm(null)}
      />
    </>
  )
}
