'use client'

/* eslint-disable @typescript-eslint/no-explicit-any */
import { Info, LoaderCircle } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useEffect, useMemo, useState } from 'react'
import { saveSettingsAction } from '@/admin/actions'
import type { FieldDef } from '@/admin/schema'
import { FieldRenderer } from '@/admin/ui/Fields'
import { AdminIcon } from '@/admin/ui/Icons'
import { Topbar, useToast } from '@/admin/ui/Shell'

type Tab = { key: string; label: string; icon: string; fields: FieldDef[] }

export function SettingsForm({ initial, tabs }: { initial: Record<string, any>; tabs: Tab[] }) {
  const router = useRouter()
  const toast = useToast()
  const [tab, setTab] = useState(tabs[0].key)
  const [values, setValues] = useState(initial)
  const [saved, setSaved] = useState(JSON.stringify(initial))
  const [busy, setBusy] = useState(false)
  const dirty = useMemo(() => JSON.stringify(values) !== saved, [values, saved])

  useEffect(() => {
    const h = (e: BeforeUnloadEvent) => dirty && e.preventDefault()
    window.addEventListener('beforeunload', h)
    return () => window.removeEventListener('beforeunload', h)
  }, [dirty])

  const set = (name: string, v: any) => setValues((s) => ({ ...s, [name]: v }))
  const save = async () => {
    setBusy(true)
    const r = await saveSettingsAction(values)
    setBusy(false)
    if (!r.ok) return toast(r.error, 'error')
    setSaved(JSON.stringify(values))
    toast('Đã lưu – website đã cập nhật')
    router.refresh()
  }
  const current = tabs.find((t) => t.key === tab)!

  return (
    <>
      <Topbar crumbs={[{ label: 'Thông tin công ty' }]}>
        <button type="button" className="btn-primary hidden md:inline-flex" onClick={save} disabled={busy}>
          {busy && <LoaderCircle className="size-4 animate-spin" />} Lưu
        </button>
      </Topbar>
      <main className="mx-auto w-full max-w-[880px] p-4 pb-28 md:p-8">
        <div className="mb-5 flex flex-col gap-1">
          <h1 className="text-h1 font-bold">Thông tin công ty</h1>
          {dirty && <p className="text-label font-semibold text-brand-red">● Có thay đổi chưa lưu</p>}
        </div>
        <p className="mb-5 flex items-start gap-2 rounded-control bg-brand-red-tint px-4 py-3 text-label text-[#9b0f14]">
          <Info className="mt-0.5 size-4 shrink-0" /> Thông tin ở đây hiển thị trên toàn bộ website (đầu trang, chân trang, trang Liên hệ).
        </p>

        <div role="tablist" aria-label="Nhóm thông tin" className="no-scrollbar mb-5 flex gap-1 overflow-x-auto border-b border-line">
          {tabs.map((t) => (
            <button
              key={t.key}
              role="tab"
              type="button"
              aria-selected={tab === t.key}
              onClick={() => setTab(t.key)}
              className={`-mb-px flex shrink-0 items-center gap-2 border-b-2 px-4 py-3 text-label font-semibold whitespace-nowrap ${
                tab === t.key ? 'border-brand-red text-brand-red' : 'border-transparent text-muted hover:text-ink'
              }`}
            >
              <AdminIcon name={t.icon} className="size-4" /> {t.label}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            save()
          }}
          className="card grid grid-cols-1 gap-5 p-4 md:grid-cols-2 md:p-8"
        >
          {current.fields.map((f, i) => (
            <FieldRenderer key={'name' in f ? f.name : i} field={f} values={values} set={set} relations={{}} />
          ))}
          <div className="hidden justify-end border-t border-line pt-5 md:col-span-2 md:flex">
            <button type="submit" className="btn-primary" disabled={busy}>
              {busy && <LoaderCircle className="size-4 animate-spin" />} Lưu
            </button>
          </div>
        </form>
      </main>
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-card p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:hidden">
        <button type="button" className="btn-primary h-11 w-full" onClick={save} disabled={busy}>
          {busy && <LoaderCircle className="size-4 animate-spin" />} Lưu
        </button>
      </div>
    </>
  )
}
