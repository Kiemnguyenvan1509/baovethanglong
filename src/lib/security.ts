import 'server-only'
import { headers } from 'next/headers'

const hits = new Map<string, number[]>()

export async function clientIp() {
  const h = await headers()
  return (h.get('cf-connecting-ip') || h.get('x-forwarded-for')?.split(',')[0] || h.get('x-real-ip') || 'unknown').trim()
}

/** Giới hạn tần suất đơn giản trong bộ nhớ (đủ cho 1 server VPS). */
export function rateLimit(key: string, max = 5, windowMs = 10 * 60 * 1000) {
  const now = Date.now()
  const arr = (hits.get(key) ?? []).filter((t) => now - t < windowMs)
  if (arr.length >= max) {
    hits.set(key, arr)
    return false
  }
  arr.push(now)
  hits.set(key, arr)
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < windowMs)) hits.delete(k)
  return true
}

/** Xác thực Cloudflare Turnstile – bỏ qua nếu chưa cấu hình khóa. */
export async function verifyTurnstile(token: string | null, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY
  if (!secret) return true
  if (!token) return false
  const body = new URLSearchParams({ secret, response: token, remoteip: ip })
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body })
  const json = (await res.json().catch(() => ({}))) as { success?: boolean }
  return Boolean(json.success)
}
