import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { listMediaAction } from '@/admin/actions'
import { requireUser } from '@/admin/server'
import { MediaLibrary } from './MediaLibrary'

export const metadata: Metadata = { title: 'Thư viện ảnh' }

export default async function MediaPage({ searchParams }: { searchParams: Promise<{ q?: string; trang?: string }> }) {
  const { user } = await requireUser()
  if (!user.roles.includes('admin') && !user.roles.includes('editor')) redirect('/admin')
  const sp = await searchParams
  const q = (sp.q ?? '').trim()
  const page = Math.max(1, Number(sp.trang) || 1)
  const r = await listMediaAction(q, page)
  return <MediaLibrary initial={r.ok ? r.items : []} total={r.ok ? r.total : 0} totalPages={r.ok ? r.totalPages : 1} page={page} q={q} />
}
