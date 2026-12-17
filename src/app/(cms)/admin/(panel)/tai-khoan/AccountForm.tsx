'use client'

import { LoaderCircle } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { saveAccountAction } from '@/admin/actions'
import { Topbar, useToast } from '@/admin/ui/Shell'

export function AccountForm({ name, email, roles, isAdmin }: { name: string; email: string; roles: string[]; isAdmin: boolean }) {
  const router = useRouter()
  const toast = useToast()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')
    const form = e.currentTarget
    setBusy(true)
    const r = await saveAccountAction(new FormData(form))
    setBusy(false)
    if (!r.ok) return setError(r.error)
    ;(form.elements.namedItem('password') as HTMLInputElement).value = ''
    ;(form.elements.namedItem('confirm') as HTMLInputElement).value = ''
    toast('Đã lưu thông tin tài khoản')
    router.refresh()
  }

  return (
    <>
      <Topbar crumbs={[{ label: 'Tài khoản' }]} />
      <main className="mx-auto w-full max-w-[880px] p-4 md:p-8">
        <h1 className="mb-1 text-h1 font-bold">Tài khoản của tôi</h1>
        <p className="mb-6 text-body text-muted">Đổi tên hiển thị hoặc mật khẩu đăng nhập.</p>
        <form onSubmit={onSubmit} className="card flex flex-col gap-5 p-4 md:p-8">
          <div className="flex flex-col gap-1.5">
            <span className="label">Email đăng nhập</span>
            <span className="min-h-11 rounded-control bg-surface px-3 py-2.5 text-body text-muted">{email}</span>
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="label">Vai trò</span>
            <div className="flex flex-wrap gap-2">
              {roles.map((r) => (
                <span key={r} className="chip bg-brand-red-tint text-brand-red">
                  {r}
                </span>
              ))}
            </div>
          </div>
          <label className="flex flex-col gap-1.5">
            <span className="label">Họ tên</span>
            <input name="name" defaultValue={name} className="input" />
          </label>
          <div className="border-t border-line pt-5">
            <h2 className="text-title font-semibold">Đổi mật khẩu</h2>
            <p className="hint">Để trống nếu không muốn đổi.</p>
          </div>
          <label className="flex flex-col gap-1.5">
            <span className="label">Mật khẩu mới</span>
            <input name="password" type="password" autoComplete="new-password" className="input" />
            <span className="hint">Tối thiểu 8 ký tự.</span>
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="label">Nhập lại mật khẩu mới</span>
            <input name="confirm" type="password" autoComplete="new-password" className="input" />
          </label>
          {error && (
            <p role="alert" className="rounded-control bg-brand-red-tint px-4 py-3 text-label text-brand-red">
              {error}
            </p>
          )}
          <div className="flex flex-wrap justify-end gap-2">
            {isAdmin && (
              <Link href="/admin/nguoi-dung" className="btn-secondary mr-auto">
                Quản lý người dùng
              </Link>
            )}
            <button type="submit" className="btn-primary" disabled={busy}>
              {busy && <LoaderCircle className="size-4 animate-spin" />} Lưu
            </button>
          </div>
        </form>
      </main>
    </>
  )
}
