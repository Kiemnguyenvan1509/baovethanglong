'use client'

import { LogOut, Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { AdminIcon } from './Icons'

export type NavItem = { href: string; label: string; icon: string; badge?: number }
export type NavGroup = { label?: string; items: NavItem[] }

/* ---------------- Toast ---------------- */
type Toast = { id: number; text: string; tone: 'success' | 'error' }
const ToastCtx = createContext<(text: string, tone?: Toast['tone']) => void>(() => {})
export const useToast = () => useContext(ToastCtx)

/* ---------------- Khung trang ---------------- */
export function Shell({ nav, user, children }: { nav: NavGroup[]; user: { name?: string; email: string }; children: React.ReactNode }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [toasts, setToasts] = useState<Toast[]>([])

  const toast = useCallback((text: string, tone: Toast['tone'] = 'success') => {
    const id = Date.now() + Math.random()
    setToasts((t) => [...t, { id, text, tone }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4000)
  }, [])

  // Đóng menu khi đổi trang
  const [path, setPath] = useState(pathname)
  if (path !== pathname) {
    setPath(pathname)
    setOpen(false)
  }
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  const logout = async () => {
    await fetch('/api/users/logout', { method: 'POST', credentials: 'include' }).catch(() => {})
    window.location.replace('/admin/login') // tải lại hẳn để xóa trạng thái đăng nhập
  }

  const isActive = (href: string) => (href === '/admin' ? pathname === '/admin' : pathname === href || pathname.startsWith(href + '/'))

  const sidebar = (
    <div className="flex h-full flex-col justify-between bg-brand-black text-white">
      <div className="flex min-h-0 flex-1 flex-col">
        <div className="flex h-16 shrink-0 items-center gap-2 border-b border-sidebar-active px-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo-512.png" alt="" className="size-8 object-contain" />
          <span className="text-label font-semibold tracking-tight whitespace-nowrap uppercase">Bảo Vệ Thăng Long</span>
        </div>
        <nav aria-label="Menu quản trị" className="no-scrollbar flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-3 pt-3 pb-8 [mask-image:linear-gradient(to_bottom,black_calc(100%-32px),transparent)]">
          {nav.map((g, i) => (
            <div key={i} className="flex flex-col gap-1">
              {g.label && <span className="px-3 pb-0.5 text-eyebrow font-semibold text-sidebar-muted uppercase">{g.label}</span>}
              {g.items.map((it) => {
                const active = isActive(it.href)
                return (
                  <Link
                    key={it.href}
                    href={it.href}
                    aria-current={active ? 'page' : undefined}
                    className={`flex h-9 items-center gap-3 rounded-control px-3 transition-colors duration-150 ${
                      active ? 'border-l-[3px] border-brand-red bg-sidebar-active text-white' : 'text-sidebar-muted hover:bg-sidebar-active hover:text-white'
                    }`}
                  >
                    <AdminIcon name={it.icon} className={`size-4 shrink-0 ${active ? 'text-brand-red' : ''}`} />
                    <span className="flex-1 truncate text-label font-semibold">{it.label}</span>
                    {Boolean(it.badge) && (
                      <span className="rounded-full bg-brand-red px-2 text-small font-semibold text-white tabular-nums">{it.badge}</span>
                    )}
                  </Link>
                )
              })}
            </div>
          ))}
        </nav>
      </div>
      <div className="flex shrink-0 items-center justify-between gap-2 border-t border-sidebar-active px-4 py-3">
        <div className="flex min-w-0 flex-col">
          <span className="truncate text-label font-semibold">{user.name || user.email}</span>
          <button type="button" onClick={logout} className="mt-0.5 inline-flex items-center gap-1 text-small text-sidebar-muted hover:text-white">
            <LogOut className="size-3.5" aria-hidden /> Đăng xuất
          </button>
        </div>
      </div>
    </div>
  )

  return (
    <ToastCtx.Provider value={toast}>
      <div className="flex min-h-screen">
        <aside className="sticky top-0 hidden h-screen w-[248px] shrink-0 md:block">{sidebar}</aside>

        {/* Mobile drawer */}
        <div className={`fixed inset-0 z-50 md:hidden ${open ? '' : 'pointer-events-none'}`} aria-hidden={!open}>
          <div className={`absolute inset-0 bg-black/40 transition-opacity ${open ? 'opacity-100' : 'opacity-0'}`} onClick={() => setOpen(false)} />
          <div className={`absolute inset-y-0 left-0 w-[280px] max-w-[85%] transition-transform duration-200 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
            {sidebar}
            <button type="button" onClick={() => setOpen(false)} aria-label="Đóng menu" className="absolute top-3 right-3 flex size-10 items-center justify-center rounded-control text-white">
              <X className="size-5" />
            </button>
          </div>
        </div>

        <div className="flex min-w-0 flex-1 flex-col">
          <MobileMenuCtx.Provider value={() => setOpen(true)}>{children}</MobileMenuCtx.Provider>
        </div>
      </div>

      <div className="pointer-events-none fixed right-4 bottom-4 z-[60] flex flex-col gap-2" aria-live="polite">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`pointer-events-auto rounded-control px-4 py-3 text-label font-semibold shadow-lg ${t.tone === 'success' ? 'bg-success text-white' : 'bg-brand-red text-white'}`}
          >
            {t.tone === 'success' ? '✓ ' : '⚠ '}
            {t.text}
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  )
}

const MobileMenuCtx = createContext<() => void>(() => {})

/* ---------------- Thanh trên ---------------- */
export function Topbar({ crumbs, children, initials }: { crumbs: { href?: string; label: string }[]; children?: React.ReactNode; initials?: string }) {
  const openMenu = useContext(MobileMenuCtx)
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-line bg-card px-4 md:px-8">
      <div className="flex min-w-0 items-center gap-2">
        <button type="button" onClick={openMenu} aria-label="Mở menu" className="flex size-10 shrink-0 items-center justify-center rounded-control border border-line md:hidden">
          <Menu className="size-5" />
        </button>
        <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-2 text-label font-semibold">
          {crumbs.map((c, i) => (
            <span key={i} className="flex min-w-0 items-center gap-2">
              {i > 0 && <span className="text-muted">/</span>}
              {c.href ? (
                <Link href={c.href} className="whitespace-nowrap text-muted hover:text-ink">
                  {c.label}
                </Link>
              ) : (
                <span className="truncate">{c.label}</span>
              )}
            </span>
          ))}
        </nav>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        {children}
        {initials && (
          <span className="hidden size-10 items-center justify-center rounded-full bg-brand-black text-small font-semibold text-white md:flex" aria-hidden>
            {initials}
          </span>
        )}
      </div>
    </header>
  )
}
