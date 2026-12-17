'use client'

/* eslint-disable @typescript-eslint/no-explicit-any */
import { ChevronDown, FileText, Plus, Trash2 } from 'lucide-react'
import type { FieldDef } from '@/admin/schema'
import type { MediaRef } from '@/admin/server'
import { GalleryInput, ImageInput } from './MediaPicker'
import { RichTextInput } from './RichText'

type Opt = { label: string; value: string }
type Values = Record<string, any>

function Wrap({ label, help, required, children, full, as = 'div' }: { label: string; help?: string; required?: boolean; children: React.ReactNode; full?: boolean; as?: 'div' | 'label' }) {
  const Tag = as
  return (
    <Tag className={`flex flex-col gap-1.5 ${full ? 'md:col-span-2' : ''}`}>
      <span className="label">
        {label}
        {required && <span className="text-brand-red"> *</span>}
      </span>
      {children}
      {help && <span className="hint">{help}</span>}
    </Tag>
  )
}

function Switch({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${checked ? 'bg-brand-red' : 'bg-line-hover'}`}
    >
      <span className={`absolute top-0.5 left-0.5 size-5 rounded-full bg-white shadow transition-transform ${checked ? 'translate-x-5' : ''}`} />
    </button>
  )
}

export function FieldRenderer({
  field,
  values,
  set,
  relations,
  previewBase,
}: {
  field: FieldDef
  values: Values
  set: (name: string, v: any) => void
  relations: Record<string, Opt[]>
  previewBase?: string
}) {
  const f = field
  switch (f.type) {
    case 'heading':
      return (
        <div className="border-t border-line pt-5 md:col-span-2">
          <h3 className="text-title font-semibold">{f.label}</h3>
          {f.help && <p className="hint mt-0.5">{f.help}</p>}
        </div>
      )
    case 'info':
      return (
        <Wrap label={f.label}>
          <span className="min-h-11 rounded-control bg-surface px-3 py-2.5 text-body break-all text-muted">{values[f.name] || '—'}</span>
        </Wrap>
      )
    case 'text':
    case 'email':
    case 'number':
    case 'date':
      return (
        <Wrap as="label" label={f.label} help={f.help} required={f.required} full={!f.half}>
          <input
            type={f.type === 'number' ? 'number' : f.type === 'date' ? 'date' : f.type === 'email' ? 'email' : 'text'}
            inputMode={f.type === 'number' ? 'numeric' : undefined}
            value={values[f.name] ?? ''}
            readOnly={f.readOnly}
            placeholder={f.placeholder}
            onChange={(e) => set(f.name, e.target.value)}
            className="input"
          />
        </Wrap>
      )
    case 'password':
      return (
        <Wrap as="label" label={f.label} help={f.help} full>
          <input type="password" autoComplete="new-password" value={values[f.name] ?? ''} onChange={(e) => set(f.name, e.target.value)} className="input" />
        </Wrap>
      )
    case 'textarea': {
      const v = String(values[f.name] ?? '')
      return (
        <Wrap as="label" label={f.label} help={f.help} required={f.required} full>
          <textarea rows={f.rows ?? 3} maxLength={f.maxLength} value={v} readOnly={f.readOnly} onChange={(e) => set(f.name, e.target.value)} className="input" />
          {f.maxLength && <span className="hint self-end tabular-nums">{v.length}/{f.maxLength}</span>}
        </Wrap>
      )
    }
    case 'select':
      return (
        <Wrap as="label" label={f.label} help={f.help} required={f.required} full={!f.half}>
          <select value={values[f.name] ?? ''} onChange={(e) => set(f.name, e.target.value)} className="input">
            <option value="">— Chọn —</option>
            {f.options.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </Wrap>
      )
    case 'multiselect': {
      const cur: string[] = values[f.name] ?? []
      return (
        <Wrap label={f.label} help={f.help} full>
          <div className="flex flex-col gap-2">
            {f.options.map((o) => (
              <label key={o.value} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-control border border-line px-3">
                <input
                  type="checkbox"
                  className="size-4 accent-[#D71920]"
                  checked={cur.includes(o.value)}
                  onChange={(e) => set(f.name, e.target.checked ? [...cur, o.value] : cur.filter((x) => x !== o.value))}
                />
                <span className="text-body">{o.label}</span>
              </label>
            ))}
          </div>
        </Wrap>
      )
    }
    case 'switch':
      return (
        <div className="flex items-center justify-between gap-4 rounded-control border border-line px-4 py-3 md:col-span-2">
          <div className="flex flex-col">
            <span className="label">{f.label}</span>
            {f.help && <span className="hint">{f.help}</span>}
          </div>
          <Switch checked={Boolean(values[f.name])} onChange={(v) => set(f.name, v)} label={f.label} />
        </div>
      )
    case 'image':
      return (
        <Wrap label={f.label} help={f.help} full>
          <ImageInput value={values[f.name] as MediaRef | null} onChange={(v) => set(f.name, v)} />
        </Wrap>
      )
    case 'gallery':
      return (
        <Wrap label={f.label} help={f.help} full>
          <GalleryInput value={(values[f.name] as MediaRef[]) ?? []} onChange={(v) => set(f.name, v)} />
        </Wrap>
      )
    case 'file': {
      const file = values[f.name] as { url?: string; filename?: string } | null
      return (
        <Wrap label={f.label} full>
          {file?.url ? (
            <a href={file.url} target="_blank" rel="noopener noreferrer" className="btn-secondary self-start">
              <FileText className="size-4" /> {file.filename || 'Mở file'}
            </a>
          ) : (
            <span className="text-body text-muted">Không có file.</span>
          )}
        </Wrap>
      )
    }
    case 'list': {
      const arr: string[] = values[f.name] ?? []
      return (
        <Wrap label={f.label} help={f.help} full>
          <div className="flex flex-col gap-2">
            {arr.map((s, i) => (
              <div key={i} className="flex gap-2">
                <input value={s} onChange={(e) => set(f.name, arr.map((x, k) => (k === i ? e.target.value : x)))} className="input" aria-label={`${f.label} ${i + 1}`} />
                <button type="button" onClick={() => set(f.name, arr.filter((_, k) => k !== i))} className="btn-danger h-11 px-3" aria-label="Xóa dòng">
                  <Trash2 className="size-4" />
                </button>
              </div>
            ))}
            <button type="button" onClick={() => set(f.name, [...arr, ''])} className="btn-secondary self-start">
              <Plus className="size-4" /> {f.addLabel ?? '+ Thêm dòng'}
            </button>
          </div>
        </Wrap>
      )
    }
    case 'repeater': {
      const rows: Values[] = values[f.name] ?? []
      const upd = (i: number, k: string, v: any) => set(f.name, rows.map((r, j) => (j === i ? { ...r, [k]: v } : r)))
      return (
        <Wrap label={f.label} help={f.help} full>
          <div className="flex flex-col gap-2">
            {rows.map((row, i) => (
              <details key={i} open={!row[f.titleField ?? ''] } className="group rounded-control border border-line bg-card">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 py-2">
                  <span className="flex min-w-0 items-center gap-2 text-label font-semibold">
                    <ChevronDown className="size-4 shrink-0 text-muted transition-transform group-open:rotate-180" />
                    <span className="truncate">{(f.titleField && row[f.titleField]) || `Dòng ${i + 1}`}</span>
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault()
                      set(f.name, rows.filter((_, j) => j !== i))
                    }}
                    className="shrink-0 text-label font-semibold text-brand-red hover:underline"
                  >
                    Xóa dòng
                  </button>
                </summary>
                <div className="grid grid-cols-1 gap-3 border-t border-line p-4">
                  {f.fields.map((s) => (
                    <label key={s.name} className="flex flex-col gap-1.5">
                      <span className="label">{s.label}</span>
                      {s.type === 'image' ? (
                        <ImageInput compact value={row[s.name] ?? null} onChange={(v) => upd(i, s.name, v)} />
                      ) : s.type === 'textarea' ? (
                        <textarea rows={2} value={row[s.name] ?? ''} onChange={(e) => upd(i, s.name, e.target.value)} className="input" />
                      ) : (
                        <input
                          type={s.type === 'number' ? 'number' : 'text'}
                          placeholder={'placeholder' in s ? s.placeholder : undefined}
                          value={row[s.name] ?? ''}
                          onChange={(e) => upd(i, s.name, e.target.value)}
                          className="input"
                        />
                      )}
                    </label>
                  ))}
                </div>
              </details>
            ))}
            <button type="button" onClick={() => set(f.name, [...rows, {}])} className="btn-secondary self-start">
              <Plus className="size-4" /> {f.addLabel ?? '+ Thêm dòng'}
            </button>
          </div>
        </Wrap>
      )
    }
    case 'richtext':
      return (
        <Wrap label={f.label} help={f.help} full>
          <RichTextInput value={values[f.name] ?? ''} onChange={(v) => set(f.name, v)} />
        </Wrap>
      )
    case 'relation': {
      const opts = relations[f.name] ?? []
      if (f.many) {
        const cur: string[] = (values[f.name] ?? []).map(String)
        return (
          <Wrap label={f.label} help={f.help} full>
            <div className="flex flex-wrap gap-2">
              {opts.map((o) => {
                const on = cur.includes(o.value)
                return (
                  <button
                    key={o.value}
                    type="button"
                    aria-pressed={on}
                    onClick={() => set(f.name, on ? cur.filter((x) => x !== o.value) : [...cur, o.value])}
                    className={`min-h-10 rounded-full border px-4 text-label font-semibold ${on ? 'border-brand-red bg-brand-red-tint text-brand-red' : 'border-line bg-card text-ink hover:border-line-hover'}`}
                  >
                    {on ? '✓ ' : ''}
                    {o.label}
                  </button>
                )
              })}
            </div>
          </Wrap>
        )
      }
      return (
        <Wrap as="label" label={f.label} help={f.help} full>
          <select value={String(values[f.name] ?? '')} onChange={(e) => set(f.name, e.target.value)} className="input">
            <option value="">— Không chọn —</option>
            {opts.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </Wrap>
      )
    }
    case 'seo': {
      const title = String(values['meta.title'] ?? '')
      const desc = String(values['meta.description'] ?? '')
      const fallbackTitle = String(values.title ?? values.name ?? '')
      return (
        <details className="group rounded-control border border-line md:col-span-2">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between px-4">
            <span className="label">Tối ưu Google (không bắt buộc)</span>
            <ChevronDown className="size-4 text-muted transition-transform group-open:rotate-180" />
          </summary>
          <div className="grid grid-cols-1 gap-4 border-t border-line p-4">
            <label className="flex flex-col gap-1.5">
              <span className="label">Tiêu đề hiển thị trên Google</span>
              <input value={title} maxLength={70} onChange={(e) => set('meta.title', e.target.value)} className="input" placeholder={fallbackTitle} />
              <span className={`hint self-end tabular-nums ${title.length > 60 ? 'text-brand-red' : ''}`}>{title.length}/60</span>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="label">Mô tả ngắn</span>
              <textarea rows={2} maxLength={200} value={desc} onChange={(e) => set('meta.description', e.target.value)} className="input" />
              <span className={`hint self-end tabular-nums ${desc.length > 160 ? 'text-brand-red' : ''}`}>{desc.length}/160</span>
            </label>
            <div className="rounded-control bg-surface p-4">
              <span className="hint">Xem trước trên Google</span>
              <p className="mt-1 truncate text-small text-success">
                baovethanglong.com{previewBase ?? ''}
                {values.slug || ''}
              </p>
              <p className="truncate text-title text-[#1a0dab]">{title || fallbackTitle || 'Tiêu đề trang'}</p>
              <p className="line-clamp-2 text-small text-muted">{desc || 'Mô tả ngắn sẽ hiện ở đây.'}</p>
            </div>
          </div>
        </details>
      )
    }
  }
}
