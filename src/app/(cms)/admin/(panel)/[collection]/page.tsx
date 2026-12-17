import Link from 'next/link'
import { loadCollection } from '@/admin/load'
import { getCollection } from '@/admin/schema'
import { getPath, mediaRef } from '@/admin/server'
import { ListTable, type Row } from '@/admin/ui/ListTable'
import { Topbar } from '@/admin/ui/Shell'
import type { AnyDoc } from '@/lib/types'

type Props = { params: Promise<{ collection: string }>; searchParams: Promise<{ q?: string; trang?: string }> }

export async function generateMetadata({ params }: Props) {
  return { title: getCollection((await params).collection)?.label ?? 'Quản trị' }
}

const PER_PAGE = 20
const fmtDate = (v: unknown) => (v ? new Date(String(v)).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' }) : '—')

export default async function ListPage({ params, searchParams }: Props) {
  const { collection } = await params
  const sp = await searchParams
  const { def, payload, fullUser } = await loadCollection(collection)
  const q = (sp.q ?? '').trim()
  const page = Math.max(1, Number(sp.trang) || 1)

  const r = await payload.find({
    collection: def.slug as never,
    where: q ? { or: def.searchFields.map((f) => ({ [f]: { like: q } })) } : undefined,
    sort: def.defaultSort ?? '-updatedAt',
    page,
    limit: PER_PAGE,
    depth: def.imageField ? 1 : 0,
    draft: def.drafts ? true : undefined,
    user: fullUser,
    overrideAccess: false,
  })

  const rows: Row[] = r.docs.map((d: AnyDoc) => ({
    id: String(d.id),
    title: String(getPath(d, def.titleField) || `#${d.id}`),
    image: def.imageField ? mediaRef(d[def.imageField])?.url : undefined,
    cells: def.columns
      .filter((c) => c.field !== def.titleField)
      .map((c) => {
        const v = getPath(d, c.field)
        switch (c.kind) {
          case 'date':
            return { text: fmtDate(v) }
          case 'options':
            return { text: Array.isArray(v) ? v.join(', ') : (c.options?.find((o) => o.value === v)?.label ?? (v || '—')) }
          case 'visible':
            return { badge: v === c.visibleWhen ? 'on' : 'off' }
          case 'status':
            return { status: String(v ?? ''), text: c.options?.find((o) => o.value === v)?.label ?? '—' }
          default:
            return { text: v == null || v === '' ? '—' : String(v) }
        }
      }),
    publicUrl: def.publicPath && (!def.drafts || d._status === 'published') ? def.publicPath(d) : null,
  }))

  const headers = def.columns.filter((c) => c.field !== def.titleField).map((c) => c.label)
  const canCreate = def.canCreate !== false

  return (
    <>
      <Topbar crumbs={[{ label: def.label }]}>
        <a href="/" target="_blank" rel="noopener noreferrer" className="btn-secondary hidden sm:inline-flex">
          Xem website ↗
        </a>
      </Topbar>
      <main className="mx-auto flex w-full max-w-[1200px] flex-col gap-6 p-4 pb-28 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-baseline gap-3">
            <h1 className="text-h1 font-bold">{def.label}</h1>
            <span className="chip bg-card text-muted tabular-nums">{r.totalDocs} mục</span>
          </div>
          {canCreate && (
            <Link href={`/admin/${def.key}/new`} className="btn-primary hidden md:inline-flex">
              + Tạo mới
            </Link>
          )}
        </div>
        <p className="-mt-3 text-body text-muted">{def.description}</p>

        <ListTable
          collectionKey={def.key}
          singular={def.singular}
          rows={rows}
          headers={headers}
          hasImage={Boolean(def.imageField)}
          titleLabel={def.columns.find((c) => c.field === def.titleField)?.label ?? 'Tên'}
          q={q}
          page={r.page ?? 1}
          totalPages={r.totalPages}
          total={r.totalDocs}
          perPage={PER_PAGE}
          canCreate={canCreate}
        />
      </main>
      {canCreate && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-card p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:hidden">
          <Link href={`/admin/${def.key}/new`} className="btn-primary h-11 w-full">
            + Tạo mới
          </Link>
        </div>
      )}
    </>
  )
}
