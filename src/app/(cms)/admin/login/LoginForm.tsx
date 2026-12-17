'use client'

import { Eye, EyeOff, LoaderCircle } from 'lucide-react'
import { useState } from 'react'

export function LoginForm({ next, firstUser }: { next: string; firstUser: boolean }) {
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')
    const fd = new FormData(e.currentTarget)
    const email = String(fd.get('email') || '').trim()
    const password = String(fd.get('password') || '')
    if (!email || !password) return setError('Vui lòng nhập email và mật khẩu.')
    if (firstUser && password.length < 8) return setError('Mật khẩu cần tối thiểu 8 ký tự.')
    setBusy(true)
    try {
      if (firstUser) {
        const r = await fetch('/api/users/first-register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({ email, password, name: String(fd.get('name') || ''), roles: ['admin'] }),
        })
        if (!r.ok) throw new Error('create')
      }
      const r = await fetch('/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email, password }),
      })
      if (r.status === 423 || r.status === 429) throw new Error('locked')
      const j = (await r.json().catch(() => ({}))) as { errors?: { message?: string }[] }
      if (!r.ok) {
        const msg = j.errors?.[0]?.message || ''
        throw new Error(/lock/i.test(msg) ? 'locked' : 'invalid')
      }
      window.location.href = next
    } catch (err) {
      const m = (err as Error).message
      setError(
        m === 'locked'
          ? 'Tài khoản tạm khóa 15 phút do đăng nhập sai nhiều lần.'
          : m === 'create'
            ? 'Không tạo được tài khoản. Vui lòng kiểm tra email.'
            : 'Email hoặc mật khẩu không đúng.',
      )
      setBusy(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4" noValidate>
      {firstUser && (
        <label className="flex flex-col gap-1">
          <span className="label">Họ tên</span>
          <input name="name" className="input" placeholder="Vũ Nam Dương" autoComplete="name" />
        </label>
      )}
      <label className="flex flex-col gap-1">
        <span className="label">Email</span>
        <input name="email" type="email" className="input" placeholder="ten@congty.vn" autoComplete="email" />
        <span className="hint">Dùng email công ty được cấp để đăng nhập.</span>
      </label>
      <label className="flex flex-col gap-1">
        <span className="label">Mật khẩu</span>
        <div className="relative flex items-center">
          <input
            name="password"
            type={show ? 'text' : 'password'}
            className="input pr-11"
            placeholder="Nhập mật khẩu"
            autoComplete={firstUser ? 'new-password' : 'current-password'}
          />
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            aria-label={show ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
            className="absolute right-1.5 inline-flex size-9 items-center justify-center rounded-sm text-muted hover:text-ink"
          >
            {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
          </button>
        </div>
        <span className="hint">Mật khẩu phân biệt chữ hoa và chữ thường.</span>
      </label>
      {!firstUser && (
        <p className="text-right text-small text-muted">Quên mật khẩu? Liên hệ quản trị viên để đặt lại.</p>
      )}
      {error && (
        <p role="alert" className="rounded-control bg-brand-red-tint px-3 py-2 text-label text-brand-red">
          {error}
        </p>
      )}
      <button type="submit" disabled={busy} className="btn-primary h-11 w-full">
        {busy && <LoaderCircle className="size-4 animate-spin" />}
        {firstUser ? 'Tạo tài khoản & đăng nhập' : 'Đăng nhập'}
      </button>
    </form>
  )
}
