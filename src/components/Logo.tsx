import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import logo from '../../public/brand/logo-512.png'

/** Logo khiên đỏ – rồng vàng "Thăng Long Security" (lấy từ ảnh đại diện fanpage). */
export function Logo({ dark = false, compact = false }: { dark?: boolean; compact?: boolean }) {
  return (
    <Link href="/" className="group flex shrink-0 items-center gap-2.5 md:gap-3" aria-label="Bảo Vệ Thăng Long – Trang chủ">
      <Image
        src={logo}
        alt="Logo Thăng Long Security"
        priority
        sizes="56px"
        className={cn(
          'h-auto shrink-0 drop-shadow-md transition-transform duration-300 group-hover:scale-105',
          compact ? 'w-10' : 'w-10 md:w-12',
        )}
      />
      <span className="flex flex-col">
        <span className={cn('text-label-lg font-extrabold leading-tight tracking-tight md:text-title-md', dark ? 'text-on-primary' : 'text-primary')}>
          BẢO VỆ THĂNG LONG
        </span>
        <span className="text-[11px] font-bold tracking-[0.22em] text-accent uppercase md:text-label-sm">Security Services</span>
      </span>
    </Link>
  )
}
