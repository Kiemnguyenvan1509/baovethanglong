'use client'

import { ChevronDown, Menu, Phone, PhoneCall, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Logo } from '@/components/Logo'
import { ZaloIcon } from '@/components/BrandIcons'
import { cn, formatPhone, telHref, zaloHref } from '@/lib/utils'

type NavService = { slug: string; title: string }

const NAV = [
  { href: '/', label: 'Trang chủ' },
  { href: '/gioi-thieu', label: 'Giới thiệu' },
  { href: '/dich-vu', label: 'Dịch vụ', hasMenu: true },
  { href: '/du-an', label: 'Dự án' },
  { href: '/tuyen-dung', label: 'Tuyển dụng' },
  { href: '/tin-tuc', label: 'Tin tức' },
  { href: '/lien-he', label: 'Liên hệ' },
]

export function Header({ services, hotline, zalo }: { services: NavService[]; hotline: string; zalo: string }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [svcOpen, setSvcOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Đóng menu khi đổi trang
  const [path, setPath] = useState(pathname)
  if (path !== pathname) {
    setPath(pathname)
    setOpen(false)
    setSvcOpen(false)
  }

  // Khóa cuộn nền + đóng bằng phím Esc
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href))

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-40 border-b border-outline bg-surface/95 backdrop-blur-md transition-shadow duration-150',
          scrolled && 'shadow-soft',
        )}
      >
        <div className="container-x flex h-16 items-center justify-between gap-4 md:h-20">
          <Logo />

          <nav aria-label="Điều hướng chính" className="hidden items-center gap-6 xl:flex">
            {NAV.map((item) =>
              item.hasMenu ? (
                <div key={item.href} className="group relative">
                  <Link
                    href={item.href}
                    className={cn(
                      'link-underline inline-flex items-center gap-1 py-2 text-label-lg font-semibold whitespace-nowrap',
                      isActive(item.href) ? 'text-primary after:scale-x-100' : 'text-on-surface hover:text-primary',
                    )}
                  >
                    {item.label}
                    <ChevronDown className="size-4 text-muted transition-transform group-hover:rotate-180" aria-hidden />
                  </Link>
                  <div className="invisible absolute left-1/2 top-full w-72 -translate-x-1/2 pt-3 opacity-0 transition-all duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <div className="flex flex-col rounded-md border border-outline bg-surface p-2 shadow-soft">
                      {services.map((s) => (
                        <Link
                          key={s.slug}
                          href={`/dich-vu/${s.slug}`}
                          className="rounded-sm px-3 py-2.5 text-body-sm text-on-surface hover:bg-surface-alt hover:text-primary"
                        >
                          {s.title}
                        </Link>
                      ))}
                      <Link href="/linh-vuc" className="mt-1 border-t border-outline px-3 pt-3 pb-1 text-label-md font-semibold text-primary hover:text-accent">
                        Giải pháp theo lĩnh vực →
                      </Link>
                      <Link href="/dich-vu" className="px-3 pt-1 pb-2 text-label-md font-semibold text-primary hover:text-accent">
                        Xem tất cả dịch vụ →
                      </Link>
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  className={cn(
                    'link-underline py-2 text-label-lg font-semibold whitespace-nowrap',
                    isActive(item.href) ? 'text-primary after:scale-x-100' : 'text-on-surface hover:text-primary',
                  )}
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <div className="flex shrink-0 items-center gap-2 md:gap-3">
            <a
              href={telHref(hotline)}
              className="hidden min-h-11 items-center gap-2 rounded-md px-3 text-primary hover:bg-surface-alt md:inline-flex"
            >
              <span className="flex size-8 items-center justify-center rounded-full bg-primary-soft">
                <PhoneCall className="size-4" aria-hidden />
              </span>
              <span className="text-label-lg font-semibold tabular-nums">{formatPhone(hotline)}</span>
            </a>
            <Link href="/bao-gia" className="btn-primary hidden min-h-11 md:inline-flex">
              Nhận báo giá
            </Link>
            <a
              href={telHref(hotline)}
              aria-label={`Gọi ngay ${formatPhone(hotline)}`}
              className="flex size-12 items-center justify-center rounded-md bg-primary-soft text-primary md:hidden"
            >
              <PhoneCall className="size-5" aria-hidden />
            </a>
            <button
              type="button"
              aria-label="Mở menu"
              aria-expanded={open}
              aria-controls="mobile-drawer"
              onClick={() => setOpen(true)}
              className="flex size-12 items-center justify-center rounded-md border border-outline bg-surface text-primary xl:hidden"
            >
              <Menu className="size-5" aria-hidden />
            </button>
          </div>
        </div>
      </header>

      {/* Drawer toàn màn hình (mobile + tablet) */}
      <div
        id="mobile-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        hidden={!open}
        className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-primary p-5 text-on-primary xl:hidden"
      >
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between border-b border-outline-dark pb-4">
            <span className="text-title-md font-bold text-accent">BẢO VỆ THĂNG LONG</span>
            <button
              type="button"
              aria-label="Đóng menu"
              onClick={() => setOpen(false)}
              className="flex size-12 items-center justify-center rounded-md bg-primary-container"
            >
              <X className="size-6" aria-hidden />
            </button>
          </div>
          <nav aria-label="Menu di động" className="flex flex-col gap-2">
            {NAV.map((item) =>
              item.hasMenu ? (
                <div key={item.href} className="overflow-hidden rounded-md border border-outline-dark bg-primary-container/60">
                  <button
                    type="button"
                    aria-expanded={svcOpen}
                    onClick={() => setSvcOpen((v) => !v)}
                    className="flex min-h-12 w-full items-center justify-between px-3 text-title-lg font-semibold text-accent"
                  >
                    Dịch vụ
                    <ChevronDown className={cn('size-5 transition-transform', svcOpen && 'rotate-180')} aria-hidden />
                  </button>
                  <div hidden={!svcOpen} className="flex flex-col gap-1 border-t border-outline-dark px-3 pt-2 pb-3">
                    {services.map((s) => (
                      <Link key={s.slug} href={`/dich-vu/${s.slug}`} className="flex min-h-12 items-center px-2 text-body text-on-dark-muted">
                        {s.title}
                      </Link>
                    ))}
                    <Link href="/linh-vuc" className="flex min-h-12 items-center px-2 text-label-lg font-semibold text-accent">
                      Giải pháp theo lĩnh vực →
                    </Link>
                    <Link href="/dich-vu" className="flex min-h-12 items-center px-2 text-label-lg font-semibold text-accent">
                      Tất cả dịch vụ →
                    </Link>
                  </div>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'flex min-h-12 items-center rounded-md px-3 text-title-lg font-semibold hover:bg-primary-container',
                    isActive(item.href) && 'bg-primary-container text-accent',
                  )}
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>
        </div>
        <div className="flex flex-col gap-3 border-t border-outline-dark pt-6">
          <div className="grid grid-cols-2 gap-3">
            <a href={telHref(hotline)} className="btn bg-success text-white">
              <Phone className="size-4" aria-hidden />
              <span className="tabular-nums">{formatPhone(hotline)}</span>
            </a>
            <a href={zaloHref(zalo)} target="_blank" rel="noopener noreferrer" className="btn bg-zalo text-white">
              <ZaloIcon className="size-5" /> Chat Zalo
            </a>
          </div>
          <Link href="/bao-gia" className="btn-primary w-full">
            Nhận báo giá
          </Link>
        </div>
      </div>
    </>
  )
}
