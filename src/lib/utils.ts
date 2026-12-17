export const cn = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ')

/** 0981165566 → 098 116 5566 ; 0968220009 → 0968 220 009 */
export const formatPhone = (raw: string) => {
  const d = raw.replace(/\D/g, '')
  if (d.length === 10 && d.startsWith('09') && /^09[0-9]{8}$/.test(d)) {
    return d.startsWith('096') || d.startsWith('097') || d.startsWith('093')
      ? `${d.slice(0, 4)} ${d.slice(4, 7)} ${d.slice(7)}`
      : `${d.slice(0, 3)} ${d.slice(3, 6)} ${d.slice(6)}`
  }
  if (d.length === 10) return `${d.slice(0, 4)} ${d.slice(4, 7)} ${d.slice(7)}`
  return raw
}

export const telHref = (raw: string) => `tel:${raw.replace(/\D/g, '')}`
export const zaloHref = (raw: string) => `https://zalo.me/${raw.replace(/\D/g, '')}`

export const formatDate = (iso?: string) =>
  iso ? new Date(iso).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' }) : ''

/** Tiêu đề trang: thêm tên thương hiệu nếu còn chỗ (giữ ≤ ~60 ký tự để Google không cắt). */
export const seoTitle = (t: string) => ({ absolute: t.length > 40 ? t : `${t} | Bảo Vệ Thăng Long` })

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '')
