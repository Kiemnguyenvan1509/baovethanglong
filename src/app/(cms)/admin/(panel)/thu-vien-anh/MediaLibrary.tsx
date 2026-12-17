'use client'

/* eslint-disable @next/next/no-img-element */
import { Check, Download, FileText, ImagePlus, LoaderCircle, Search, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { deleteMediaAction, updateMediaAction, uploadMediaAction, type MediaItem } from '@/admin/actions'
import { ConfirmDialog } from '@/admin/ui/Dialog'
import { Topbar, useToast } from '@/admin/ui/Shell'

type Upload = { name: string; status: 'wait' | 'up' | 'done' | 'error'; error?: string }

const fmtSize = (b?: number) => (b ? (b > 1024 * 1024 ? `${(b / 1024 / 1024).toFixed(1)} MB` : `${Math.round(b / 1024)} KB`) : '')

export function MediaLibrary({ initial, total, totalPages, page, q: q0 }: { initial: MediaItem[]; total: number; totalPages: number; page: number; q: string }) {
  const router = useRouter()
  const pathname = usePathname()
  const toast = useToast()
  const [q, setQ] = useState(q0)
  const [sel, setSel] = useState<(string | number)[]>([])
  const [active, setActive] = useState<MediaItem | null>(null)
  const [uploads, setUploads] = useState<Upload[]>([])
  const [drag, setDrag] = useState(false)
  const [confirm, setConfirm] = useState<(string | number)[] | null>(null)
  const [busy, setBusy] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (q === q0) return
    const t = setTimeout(() => router.replace(q ? `${pathname}?q=${encodeURIComponent(q)}` : pathname), 350)
    return () => clearTimeout(t)
  }, [q, q0, pathname, router])

  // Dữ liệu mới từ server: bỏ chọn, cập nhật ảnh đang xem
  const [data, setData] = useState(initial)
  if (data !== initial) {
    setData(initial)
    setSel([])
    if (active) setActive(initial.find((m) => m.id === active.id) ?? null)
  }

  const upload = async (files: FileList | File[] | null) => {
    const list = [...(files ?? [])]
    if (!list.length) return
    setUploads(list.map((f) => ({ name: f.name, status: 'wait' })))
    let ok = 0
    for (let i = 0; i < list.length; i++) {
      setUploads((u) => u.map((x, k) => (k === i ? { ...x, status: 'up' } : x)))
      const fd = new FormData()
      fd.append('file', list[i])
      const r = await uploadMediaAction(fd)
      if (r.ok) ok++
      setUploads((u) => u.map((x, k) => (k === i ? { ...x, status: r.ok ? 'done' : 'error', error: r.ok ? undefined : r.error } : x)))
    }
    if (ok) toast(`Đã tải ${ok} ảnh lên`)
    router.refresh()
    setTimeout(() => setUploads((u) => u.filter((x) => x.status === 'error')), 2500)
  }

  const doDelete = async () => {
    if (!confirm) return
    setBusy(true)
    const r = await deleteMediaAction(confirm)
    setBusy(false)
    setConfirm(null)
    if (!r.ok) return toast(r.error, 'error')
    toast(`Đã xóa ${r.deleted} ảnh`)
    if (active && confirm.includes(active.id)) setActive(null)
    router.refresh()
  }

  return (
    <>
      <Topbar crumbs={[{ label: 'Thư viện ảnh' }]}>
        <button type="button" className="btn-primary" onClick={() => fileRef.current?.click()}>
          <ImagePlus className="size-4" /> <span className="hidden sm:inline">Tải ảnh lên</span>
        </button>
      </Topbar>
      <input ref={fileRef} type="file" accept="image/*,application/pdf" multiple hidden onChange={(e) => upload(e.target.files)} />

      <div className="flex min-h-0 flex-1">
        <main className="mx-auto flex w-full min-w-0 max-w-[1200px] flex-col gap-6 p-4 md:p-8">
          <div className="flex items-baseline gap-3">
            <h1 className="text-h1 font-bold">Thư viện ảnh</h1>
            <span className="chip bg-card text-muted tabular-nums">{total} ảnh</span>
          </div>

          <div
            role="button"
            tabIndex={0}
            onClick={() => fileRef.current?.click()}
            onKeyDown={(e) => e.key === 'Enter' && fileRef.current?.click()}
            onDragOver={(e) => {
              e.preventDefault()
              setDrag(true)
            }}
            onDragLeave={() => setDrag(false)}
            onDrop={(e) => {
              e.preventDefault()
              setDrag(false)
              upload(e.dataTransfer.files)
            }}
            className={`flex flex-col items-center justify-center gap-2 rounded-card border-2 border-dashed px-4 py-8 text-center transition-colors ${
              drag ? 'border-brand-red bg-brand-red-tint' : 'border-line bg-card hover:border-brand-red'
            }`}
          >
            <span className="flex size-12 items-center justify-center rounded-full bg-brand-red-tint text-brand-red">
              <ImagePlus className="size-6" />
            </span>
            <span className="text-title font-semibold">Kéo thả ảnh vào đây hoặc bấm để chọn</span>
            <span className="hint">JPG, PNG, WebP – tối đa 10MB · chọn được nhiều ảnh cùng lúc</span>
          </div>

          {uploads.length > 0 && (
            <div className="card flex flex-col gap-2 p-4">
              <span className="label">Đang tải lên ({uploads.length} ảnh)</span>
              {uploads.map((u, i) => (
                <div key={i} className="flex items-center gap-3 text-label">
                  <span className="min-w-0 flex-1 truncate">{u.name}</span>
                  {u.status === 'up' && <LoaderCircle className="size-4 animate-spin text-brand-red" />}
                  {u.status === 'wait' && <span className="hint">Chờ…</span>}
                  {u.status === 'done' && <Check className="size-4 text-success" />}
                  {u.status === 'error' && <span className="text-small text-brand-red">{u.error}</span>}
                </div>
              ))}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="relative w-full max-w-sm">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" aria-hidden />
              <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Tìm ảnh…" aria-label="Tìm ảnh" className="input pl-9" />
            </div>
            {sel.length > 0 && (
              <div className="flex items-center gap-3 rounded-control border border-line bg-card px-4 py-2">
                <span className="text-label font-semibold tabular-nums">Đã chọn {sel.length}</span>
                <span className="text-line">–</span>
                <button type="button" onClick={() => setConfirm(sel)} className="text-label font-semibold text-brand-red hover:underline">
                  Xóa
                </button>
                <button type="button" onClick={() => setSel([])} className="text-label text-muted hover:underline">
                  Bỏ chọn
                </button>
              </div>
            )}
          </div>

          {initial.length === 0 ? (
            <p className="card px-6 py-14 text-center text-muted">{q0 ? 'Không tìm thấy ảnh nào.' : 'Thư viện chưa có ảnh.'}</p>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {initial.map((m) => {
                const checked = sel.includes(m.id)
                const isPdf = /\.pdf$/i.test(m.filename || '')
                return (
                  <div key={m.id} className={`group card overflow-hidden ${active?.id === m.id ? 'border-brand-red ring-2 ring-brand-red/20' : ''}`}>
                    <button type="button" onClick={() => setActive(m)} className="relative block aspect-square w-full bg-surface">
                      {isPdf ? (
                        <FileText className="absolute inset-0 m-auto size-10 text-muted" />
                      ) : (
                        <img src={m.url} alt={m.alt || ''} loading="lazy" className="size-full object-cover" />
                      )}
                    </button>
                    <div className="flex items-center gap-2 px-3 py-2">
                      <input
                        type="checkbox"
                        aria-label={`Chọn ${m.filename}`}
                        checked={checked}
                        onChange={() => setSel((s) => (checked ? s.filter((x) => x !== m.id) : [...s, m.id]))}
                        className="size-4 shrink-0 accent-[#D71920]"
                      />
                      <span className="truncate text-small text-muted" title={m.filename}>
                        {m.filename}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          )}

          {totalPages > 1 && (
            <div className="flex flex-wrap gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <Link
                  key={n}
                  href={`${pathname}?${new URLSearchParams({ ...(q0 ? { q: q0 } : {}), trang: String(n) })}`}
                  className={`flex size-9 items-center justify-center rounded-control text-label font-semibold ${n === page ? 'bg-brand-black text-white' : 'border border-line bg-card'}`}
                >
                  {n}
                </Link>
              ))}
            </div>
          )}
        </main>

        {active && <DetailPanel key={active.id} m={active} onClose={() => setActive(null)} onDelete={() => setConfirm([active.id])} />}
      </div>

      <ConfirmDialog
        open={Boolean(confirm)}
        title={confirm && confirm.length > 1 ? `Xóa ${confirm.length} ảnh?` : 'Xóa ảnh này?'}
        message="Ảnh sẽ bị gỡ khỏi mọi trang đang dùng nó. Thao tác này không hoàn tác được."
        busy={busy}
        onConfirm={doDelete}
        onClose={() => setConfirm(null)}
      />
    </>
  )
}

function DetailPanel({ m, onClose, onDelete }: { m: MediaItem; onClose: () => void; onDelete: () => void }) {
  const router = useRouter()
  const toast = useToast()
  const [alt, setAlt] = useState(m.alt || '')
  const [caption, setCaption] = useState(m.caption || '')
  const [file, setFile] = useState<File | null>(null)
  const [busy, setBusy] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)
  const preview = file ? URL.createObjectURL(file) : m.full || m.url

  const save = async () => {
    setBusy(true)
    const fd = new FormData()
    fd.append('alt', alt)
    fd.append('caption', caption)
    if (file) fd.append('file', file)
    const r = await updateMediaAction(m.id, fd)
    setBusy(false)
    if (!r.ok) return toast(r.error, 'error')
    toast('Đã lưu ảnh – website đã cập nhật')
    setFile(null)
    router.refresh()
  }

  return (
    <aside className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-card md:sticky md:top-16 md:z-auto md:h-[calc(100vh-4rem)] md:w-[360px] md:shrink-0 md:border-l md:border-line">
      <div className="flex items-center justify-between border-b border-line px-5 py-4">
        <h2 className="text-title font-semibold">Chi tiết ảnh</h2>
        <button type="button" onClick={onClose} aria-label="Đóng" className="flex size-9 items-center justify-center rounded-control text-muted hover:bg-surface">
          <X className="size-5" />
        </button>
      </div>
      <div className="flex flex-col gap-4 p-5">
        <div className="overflow-hidden rounded-control border border-line bg-surface">
          {/\.pdf$/i.test(m.filename || '') && !file ? (
            <div className="flex aspect-video items-center justify-center">
              <FileText className="size-10 text-muted" />
            </div>
          ) : (
            <img src={preview} alt={alt} className="max-h-72 w-full object-contain" />
          )}
        </div>
        <p className="text-small break-all text-muted">
          {m.filename}
          {m.width ? ` · ${m.width}×${m.height}px` : ''} {fmtSize(m.filesize) && `· ${fmtSize(m.filesize)}`}
        </p>
        {file && <p className="rounded-control bg-brand-red-tint px-3 py-2 text-small text-brand-red">Ảnh mới “{file.name}” sẽ thay thế khi bấm Lưu.</p>}
        <label className="flex flex-col gap-1.5">
          <span className="label">
            Mô tả ảnh <span className="text-brand-red">*</span>
          </span>
          <textarea rows={2} value={alt} onChange={(e) => setAlt(e.target.value)} className="input" />
          <span className="hint">Mô tả ngắn nội dung ảnh, giúp Google hiểu ảnh.</span>
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="label">Chú thích</span>
          <input value={caption} onChange={(e) => setCaption(e.target.value)} className="input" />
        </label>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="btn-secondary" onClick={() => fileRef.current?.click()}>
            Thay ảnh khác
          </button>
          <a href={m.full || m.url} download className="btn-secondary">
            <Download className="size-4" /> Tải xuống
          </a>
          <button type="button" className="btn-danger" onClick={onDelete}>
            Xóa ảnh
          </button>
        </div>
        <input ref={fileRef} type="file" accept="image/*,application/pdf" hidden onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
        <button type="button" className="btn-primary h-11 w-full" onClick={save} disabled={busy}>
          {busy && <LoaderCircle className="size-4 animate-spin" />} Lưu
        </button>
      </div>
    </aside>
  )
}
