'use client'

import { Check, Link2 } from 'lucide-react'
import { useState } from 'react'
import { FacebookIcon } from '@/components/BrandIcons'

export function ShareButtons({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <div className="flex flex-wrap items-center gap-3 border-t border-outline pt-6">
      <span className="text-label-lg font-semibold">Chia sẻ:</span>
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="btn min-h-11 bg-[#1877F2] px-4 text-white"
      >
        <FacebookIcon className="size-5" /> Facebook
      </a>
      <button
        type="button"
        onClick={async () => {
          if (navigator.share) {
            await navigator.share({ url, title }).catch(() => {})
            return
          }
          await navigator.clipboard.writeText(url)
          setCopied(true)
          setTimeout(() => setCopied(false), 2000)
        }}
        className="btn-outline min-h-11 px-4"
      >
        {copied ? <Check className="size-4 text-success" aria-hidden /> : <Link2 className="size-4" aria-hidden />}
        {copied ? 'Đã sao chép' : 'Sao chép link'}
      </button>
    </div>
  )
}
