'use client'

/* eslint-disable @next/next/no-img-element */
import { ImagePlus, LoaderCircle, Search, Upload, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { listMediaAction, uploadMediaAction, type MediaItem } from '@/admin/actions'
import type { MediaRef } from '@/admin/server'
import { Dialog } from './Dialog'
import { useToast } from './Shell'

/** Tải 1 hoặc nhiều file lên thư viện, trả về danh sách ảnh đã tải. */
async function uploadFiles(files: File[], onProgress?: (done: number) => void): Promise<{ ok: MediaRef[]; errors: string[] }> {
  const ok: MediaRef[] = []
  const errors: string[] = []
  let done = 0
  for (const f of files) {
    const fd = new FormData()
    fd.append('file', f)
    const r = await uploadMediaAction(fd)
    if (r.ok) ok.push(r.media)
    else errors.push(r.error)
    onProgress?.(++done)
  }
  return { ok, errors }
}

/** Hộp chọn ảnh từ thư viện (có tìm kiếm + tải ảnh mới). */
export function MediaPicker({
  open,
  multiple,
  onClose,
  onPick,
}: {
  open: boolean
  multiple?: boolean
  onClose: () => void
  onPick: (items: MediaRef[]) => void
}) {
  const toast = useToast()
  const [q, setQ] = useState('')
  const [items, setItems] = useState<MediaItem[]>([])
  const [loading, setLoading] = useState(false)
  const [picked, setPicked] = useState<MediaRef[]>([])
  const [uploading, setUploading] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const load = useCallback(async (query: string) => {
    setLoading(true)
    const r = await listMediaAction(query)
    if (r.ok) setItems(r.items)
    setLoading(false)
  }, [])

  // Mỗi lần mở hộp chọn thì bắt đầu lại từ đầu
  const [wasOpen, setWasOpen] = useState(open)
  if (open !== wasOpen) {
    setWasOpen(open)
    if (open) setPicked([])
  }

  useEffect(() => {
    if (!open) return
    const t = setTimeout(() => load(q), 250)
    return () => clearTimeout(t)
  }, [open, q, load])

  const toggle = (m: MediaRef) => {
    if (!multiple) {
      onPick([m])
      onClose()
      return
    }
    setPicked((p) => (p.some((x) => x.id === m.id) ? p.filter((x) => x.id !== m.id) : [...p, m]))
  }

  const onUpload = async (files: FileList | null) => {
    if (!files?.length) return
    setUploading(true)
    const { ok, errors } = await uploadFiles([...files])
    setUploading(false)
    errors.forEach((e) => toast(e, 'error'))
    if (ok.length) {
      toast(`Đã tải ${ok.length} ảnh`)
      if (!multiple) {
        onPick([ok[0]])
        onClose()
        return
      }
      setPicked((p) => [...p, ...ok])
      load(q)
    }
  }

  return (
    <Dialog open={open} title="Chọn ảnh từ thư viện" onClose={onClose} wide>
      <div className="flex flex-col gap-4 p-5">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative min-w-0 flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" aria-hidden />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Tìm ảnh…" className="input pl-9" aria-label="Tìm ảnh" />
          </div>
          <button type="button" className="btn-secondary" onClick={() => fileRef.current?.click()} disabled={uploading}>
            {uploading ? <LoaderCircle className="size-4 animate-spin" /> : <Upload className="size-4" />}
            Tải ảnh mới
          </button>
          <input ref={fileRef} type="file" accept="image/*" multiple={multiple} hidden onChange={(e) => onUpload(e.target.files)} />
        </div>
        {loading ? (
          <p className="py-10 text-center text-muted">Đang tải…</p>
        ) : items.length === 0 ? (
          <p className="py-10 text-center text-muted">Không có ảnh nào.</p>
        ) : (
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
            {items.map((m) => {
              const on = picked.some((x) => x.id === m.id)
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => toggle(m)}
                  title={m.alt || m.filename}
                  className={`relative aspect-square overflow-hidden rounded-control border-2 ${on ? 'border-brand-red' : 'border-transparent hover:border-line-hover'}`}
                >
                  <img src={m.url} alt={m.alt || ''} loading="lazy" className="size-full object-cover" />
                  {on && <span className="absolute top-1 right-1 flex size-6 items-center justify-center rounded-full bg-brand-red text-small text-white">✓</span>}
                </button>
              )
            })}
          </div>
        )}
      </div>
      {multiple && (
        <div className="sticky bottom-0 flex items-center justify-end gap-2 border-t border-line bg-card px-5 py-3">
          <span className="mr-auto text-label text-muted">Đã chọn {picked.length}</span>
          <button type="button" className="btn-secondary" onClick={onClose}>
            Hủy
          </button>
          <button
            type="button"
            className="btn-primary"
            disabled={!picked.length}
            onClick={() => {
              onPick(picked)
              onClose()
            }}
          >
            Thêm ảnh đã chọn
          </button>
        </div>
      )}
    </Dialog>
  )
}

/** Ô 1 ảnh: xem trước + Thay ảnh / Chọn từ thư viện / Gỡ ảnh; khi trống là vùng kéo thả. */
export function ImageInput({ value, onChange, compact }: { value: MediaRef | null; onChange: (v: MediaRef | null) => void; compact?: boolean }) {
  const toast = useToast()
  const [picker, setPicker] = useState(false)
  const [busy, setBusy] = useState(false)
  const [drag, setDrag] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const upload = async (files: FileList | null) => {
    if (!files?.length) return
    setBusy(true)
    const { ok, errors } = await uploadFiles([files[0]])
    setBusy(false)
    errors.forEach((e) => toast(e, 'error'))
    if (ok[0]) onChange(ok[0])
  }

  return (
    <>
      {value ? (
        <div className={`flex flex-col gap-3 rounded-control border border-line p-3 sm:flex-row sm:items-center ${compact ? '' : ''}`}>
          <img src={value.url} alt={value.alt || ''} className={`${compact ? 'h-20 w-28' : 'h-32 w-full sm:w-48'} rounded-sm object-cover`} />
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn-secondary h-9" onClick={() => fileRef.current?.click()} disabled={busy}>
              {busy ? 'Đang tải…' : 'Thay ảnh'}
            </button>
            <button type="button" className="btn-secondary h-9" onClick={() => setPicker(true)}>
              Chọn từ thư viện
            </button>
            <button type="button" className="btn-danger h-9" onClick={() => onChange(null)}>
              Gỡ ảnh
            </button>
          </div>
        </div>
      ) : (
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
          className={`flex flex-col items-center justify-center gap-2 rounded-control border-2 border-dashed px-4 text-center transition-colors ${compact ? 'py-4' : 'py-8'} ${
            drag ? 'border-brand-red bg-brand-red-tint' : 'border-line hover:border-brand-red'
          }`}
        >
          {busy ? <LoaderCircle className="size-6 animate-spin text-brand-red" /> : <ImagePlus className="size-6 text-brand-red" />}
          <span className="text-label font-semibold">{busy ? 'Đang tải ảnh…' : 'Kéo thả ảnh vào đây hoặc bấm để chọn ảnh'}</span>
          <span className="hint">
            JPG, PNG, WebP (tối đa 10MB) ·{' '}
            <button
              type="button"
              className="font-semibold text-brand-red underline"
              onClick={(e) => {
                e.stopPropagation()
                setPicker(true)
              }}
            >
              Chọn từ thư viện
            </button>
          </span>
        </div>
      )}
      <input ref={fileRef} type="file" accept="image/*,application/pdf" hidden onChange={(e) => upload(e.target.files)} />
      <MediaPicker open={picker} onClose={() => setPicker(false)} onPick={(m) => onChange(m[0])} />
    </>
  )
}

/** Ô nhiều ảnh (thư viện ảnh của bài). */
export function GalleryInput({ value, onChange }: { value: MediaRef[]; onChange: (v: MediaRef[]) => void }) {
  const [picker, setPicker] = useState(false)
  const move = (i: number, d: number) => {
    const j = i + d
    if (j < 0 || j >= value.length) return
    const next = [...value]
    ;[next[i], next[j]] = [next[j], next[i]]
    onChange(next)
  }
  return (
    <>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5">
        {value.map((m, i) => (
          <div key={`${m.id}-${i}`} className="group relative aspect-square overflow-hidden rounded-control border border-line">
            <img src={m.url} alt={m.alt || ''} className="size-full object-cover" />
            <button
              type="button"
              onClick={() => onChange(value.filter((_, k) => k !== i))}
              aria-label="Xóa ảnh khỏi danh sách"
              className="absolute top-1 right-1 flex size-7 items-center justify-center rounded-full bg-black/70 text-white hover:bg-brand-red"
            >
              <X className="size-4" />
            </button>
            <div className="absolute inset-x-1 bottom-1 hidden justify-between group-hover:flex">
              <button type="button" onClick={() => move(i, -1)} className="rounded-sm bg-black/70 px-2 text-small text-white" aria-label="Lên trước">
                ←
              </button>
              <button type="button" onClick={() => move(i, 1)} className="rounded-sm bg-black/70 px-2 text-small text-white" aria-label="Ra sau">
                →
              </button>
            </div>
          </div>
        ))}
        <button
          type="button"
          onClick={() => setPicker(true)}
          className="flex aspect-square flex-col items-center justify-center gap-1 rounded-control border-2 border-dashed border-line text-label font-semibold text-muted hover:border-brand-red hover:text-brand-red"
        >
          <ImagePlus className="size-5" />+ Thêm ảnh
        </button>
      </div>
      <MediaPicker open={picker} multiple onClose={() => setPicker(false)} onPick={(m) => onChange([...value, ...m.filter((x) => !value.some((v) => v.id === x.id))])} />
    </>
  )
}
