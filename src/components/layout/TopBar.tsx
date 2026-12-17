import { Clock, Mail, Phone } from 'lucide-react'
import { FacebookIcon, ZaloIcon } from '@/components/BrandIcons'
import type { SettingsVM } from '@/lib/data'
import { formatPhone, telHref, zaloHref } from '@/lib/utils'

export function TopBar({ s }: { s: SettingsVM }) {
  return (
    <div className="hidden border-b border-outline-dark bg-primary text-on-primary md:block">
      <div className="container-x flex h-10 items-center justify-between gap-4 text-body-sm">
        <div className="flex items-center gap-6">
          <a href={telHref(s.hotlines[0])} className="inline-flex items-center gap-2 hover:text-accent">
            <Phone className="size-3.5 text-accent" aria-hidden />
            <span className="tabular-nums">Hotline: {s.hotlines.map(formatPhone).join(' · ')}</span>
          </a>
          <a href={`mailto:${s.email}`} className="hidden items-center gap-2 text-on-dark-muted hover:text-on-primary lg:inline-flex">
            <Mail className="size-3.5 text-accent" aria-hidden />
            {s.email}
          </a>
          <span className="hidden items-center gap-2 text-on-dark-muted xl:inline-flex">
            <Clock className="size-3.5 text-accent" aria-hidden />
            Phục vụ 24/7
          </span>
        </div>
        <div className="flex items-center gap-2">
          <a
            href={s.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook Bảo Vệ Thăng Long"
            className="flex size-7 items-center justify-center rounded-full bg-primary-container hover:bg-accent hover:text-on-accent"
          >
            <FacebookIcon className="size-4" />
          </a>
          <a
            href={zaloHref(s.zaloPhone)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat Zalo với Bảo Vệ Thăng Long"
            className="flex size-7 items-center justify-center rounded-full bg-primary-container hover:bg-zalo"
          >
            <ZaloIcon className="size-4" />
          </a>
        </div>
      </div>
    </div>
  )
}
