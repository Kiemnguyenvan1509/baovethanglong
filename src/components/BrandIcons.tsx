import type { SVGProps } from 'react'

/** Lucide v1 đã bỏ icon thương hiệu → tự vẽ biểu tượng Facebook & Zalo đơn giản. */
export function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3z" />
    </svg>
  )
}

export function ZaloIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path
        d="M12 3C6.5 3 2 6.9 2 11.6c0 2.6 1.4 4.9 3.6 6.5L5 21l3.4-1.7c1.1.3 2.3.5 3.6.5 5.5 0 10-3.9 10-8.6S17.5 3 12 3z"
        fill="currentColor"
      />
      <text x="12" y="14.2" textAnchor="middle" fontSize="6.2" fontWeight="700" fill="#0068FF" fontFamily="Arial, sans-serif">
        Zalo
      </text>
    </svg>
  )
}
