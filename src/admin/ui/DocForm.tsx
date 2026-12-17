'use client'

/* eslint-disable @typescript-eslint/no-explicit-any */
import { LoaderCircle } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useEffect, useMemo, useState } from 'react'
import { deleteDocsAction, saveDocAction } from '@/admin/actions'
import type { FieldDef } from '@/admin/schema'
import { ConfirmDialog } from './Dialog'
import { FieldRenderer } from './Fields'
import { Topbar, useToast } from './Shell'

type Props = {
  collectionKey: string
  label: string
  singular: string
  id: string | null
  title: string
  description: string
  fields: FieldDef[]
  initial: Record<string, any>
  relations: Record<string, { label: string; value: string }[]>
  publicUrl: string | null
  previewBase?: string
  canCreate: boolean
}

export function DocForm(p: Props) {
  const router = useRouter()
  const toast = useToast()
  const [values, setValues] = useState(p.initial)
  const [saved, setSaved] = useState(JSON.stringify(p.initial))
  const [busy, setBusy] = useState(false)
  const [confirm, setConfirm] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState('')

  const dirty = useMemo(() => JSON.stringify(values) !== saved, [values, saved])
  useEffect(() => {
    const h = (e: BeforeUnloadEvent) => {
      if (!dirty) return
      e.preventDefault()
    }
    window.addEventListener('beforeunload', h)
    return () => window.removeEventListener('beforeunload', h)
  }, [dirty])

  const set = (name: string, v: any) => setValues((s) => ({ ...s, [name]: v }))

  const save = async () => {
    setError('')
    const missing = p.fields.filter((f) => 'required' in f && f.required && 'name' in f && !String(values[f.name] ?? '').trim())
    if (missing.length) {
      setError(`Vui lòng điền: ${missing.map((f) => ('label' in f ? f.label : '')).join(', ')}`)
      return
    }
    setBusy(true)
    const r = await saveDocAction(p.collectionKey, p.id, values)
    setBusy(false)
    if (!r.ok) {
      setError(r.error)
      toast(r.error, 'error')
      return
    }
    setSaved(JSON.stringify(values))
    toast('Đã lưu – website đã cập nhật')
    if (!p.id) router.replace(`/admin/${p.collectionKey}/${r.id}`)
    else router.refresh()
  }

  const remove = async () => {
    if (!p.id) return
    setDeleting(true)
    const r = await deleteDocsAction(p.collectionKey, [p.id])
    setDeleting(false)
    setConfirm(false)
    if (!r.ok) return toast(r.error, 'error')
    setSaved(JSON.stringify(values))
    toast(`Đã xóa ${p.singular}`)
    router.replace(`/admin/${p.collectionKey}`)
  }

  // Ctrl/Cmd + S để lưu
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault()
        if (!busy) save()
      }
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  })

  return (
    <>
      <Topbar crumbs={[{ href: `/admin/${p.collectionKey}`, label: p.label }, { label: p.title }]}>
        {p.id && (
          <button type="button" className="btn-danger hidden sm:inline-flex" onClick={() => setConfirm(true)}>
            Xóa
          </button>
        )}
        {p.publicUrl && (
          <a href={p.publicUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary hidden sm:inline-flex">
            Xem trên website ↗
          </a>
        )}
        <button type="button" className="btn-primary hidden md:inline-flex" onClick={save} disabled={busy}>
          {busy && <LoaderCircle className="size-4 animate-spin" />} Lưu
        </button>
      </Topbar>

      <main className="mx-auto w-full max-w-[880px] p-4 pb-28 md:p-8">
        <div className="mb-6 flex flex-col gap-1">
          <h1 className="text-h1 font-bold">{p.id ? `Sửa ${p.singular}` : `Thêm ${p.singular} mới`}</h1>
          <p className="text-body text-muted">{p.description}</p>
          {dirty && <p className="mt-1 text-label font-semibold text-brand-red">● Có thay đổi chưa lưu</p>}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            save()
          }}
          className="card grid grid-cols-1 gap-5 p-4 md:grid-cols-2 md:p-8"
        >
          {p.fields.map((f, i) => (
            <FieldRenderer key={'name' in f ? f.name : `${f.type}-${i}`} field={f} values={values} set={set} relations={p.relations} previewBase={p.previewBase} />
          ))}
          {error && (
            <p role="alert" className="rounded-control bg-brand-red-tint px-4 py-3 text-label text-brand-red md:col-span-2">
              {error}
            </p>
          )}
          <div className="hidden justify-end gap-2 border-t border-line pt-5 md:col-span-2 md:flex">
            <button type="button" className="btn-secondary" onClick={() => router.push(`/admin/${p.collectionKey}`)}>
              Quay lại danh sách
            </button>
            <button type="submit" className="btn-primary" disabled={busy}>
              {busy && <LoaderCircle className="size-4 animate-spin" />} Lưu
            </button>
          </div>
        </form>
      </main>

      {/* Mobile: thanh Lưu dính đáy */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t border-line bg-card p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:hidden">
        {p.id && (
          <button type="button" className="btn-danger h-11" onClick={() => setConfirm(true)}>
            Xóa
          </button>
        )}
        <button type="button" className="btn-primary h-11 flex-1" onClick={save} disabled={busy}>
          {busy && <LoaderCircle className="size-4 animate-spin" />} Lưu
        </button>
      </div>

      <ConfirmDialog
        open={confirm}
        title={`Xóa ${p.singular} này?`}
        message="Thao tác này không hoàn tác được. Nội dung sẽ biến mất khỏi website ngay."
        busy={deleting}
        onConfirm={remove}
        onClose={() => setConfirm(false)}
      />
    </>
  )
}
