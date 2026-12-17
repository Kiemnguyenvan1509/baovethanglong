'use client'

import { Send } from 'lucide-react'

/** Thanh dính đáy trên mobile: cuộn tới form ứng tuyển. */
export function MobileApplyBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-outline bg-surface/95 p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur-md md:hidden">
      <button
        type="button"
        onClick={() => {
          document.getElementById('ung-tuyen')?.scrollIntoView({ behavior: 'smooth' })
          setTimeout(() => document.getElementById('name')?.focus({ preventScroll: true }), 500)
        }}
        className="btn-primary w-full"
      >
        <Send className="size-4" aria-hidden /> Ứng tuyển ngay
      </button>
    </div>
  )
}
