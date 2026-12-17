'use client'

import { ArrowUp, FileText, Phone } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { ZaloIcon } from '@/components/BrandIcons'
import { cn, telHref, zaloHref } from '@/lib/utils'

/**
 * - Mobile (<768px): thanh hành động cố định cạnh dưới: Gọi ngay / Zalo / Báo giá.
 * - Tablet & desktop: nút nổi góc phải (gọi, Zalo, lên đầu trang).
 * Ẩn trên trang báo giá và trang chi tiết tuyển dụng (các trang có thanh dính riêng).
 */
export function ActionBar({ hotline, zalo }: { hotline: string; zalo: string }) {
  const pathname = usePathname()
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const hideMobileBar = pathname.startsWith('/bao-gia') || /^\/tuyen-dung\/[^/]+/.test(pathname)

  return (
    <>
      {!hideMobileBar && (
        <nav
          aria-label="Liên hệ nhanh"
          className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 border-t border-outline bg-surface/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_-12px_rgb(14_14_16/0.25)] backdrop-blur-md md:hidden"
        >
          <a href={telHref(hotline)} className="flex h-16 flex-col items-center justify-center gap-1 text-label-md font-semibold text-success">
            <Phone className="size-5" aria-hidden />
            Gọi ngay
          </a>
          <a
            href={zaloHref(zalo)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-16 flex-col items-center justify-center gap-1 text-label-md font-semibold text-zalo"
          >
            <ZaloIcon className="size-6" />
            Zalo
          </a>
          <Link href="/bao-gia" className="m-2 flex flex-col items-center justify-center gap-0.5 rounded-md bg-accent text-label-md font-bold text-on-accent">
            <FileText className="size-5" aria-hidden />
            Báo giá
          </Link>
        </nav>
      )}

      <div className="fixed right-5 bottom-6 z-30 hidden flex-col gap-3 md:flex">
        <a
          href={zaloHref(zalo)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat Zalo"
          className="flex size-14 items-center justify-center rounded-full bg-zalo text-white shadow-lg transition-transform hover:scale-105"
        >
          <ZaloIcon className="size-8" />
        </a>
        <a
          href={telHref(hotline)}
          aria-label="Gọi hotline"
          className="relative flex size-14 items-center justify-center rounded-full bg-success text-white shadow-lg transition-transform hover:scale-105"
        >
          <span className="absolute inset-0 animate-ping rounded-full bg-success/40" aria-hidden />
          <Phone className="relative size-6" aria-hidden />
        </a>
        <button
          type="button"
          aria-label="Lên đầu trang"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className={cn(
            'flex size-14 items-center justify-center rounded-full border border-outline bg-surface text-primary shadow-lg transition-all',
            showTop ? 'opacity-100' : 'pointer-events-none opacity-0',
          )}
        >
          <ArrowUp className="size-5" aria-hidden />
        </button>
      </div>
    </>
  )
}
