import type { Payload } from 'payload'
import { SERVICE_OPTIONS } from './constants'
import { sendZaloText } from './zalo'
import type { AnyDoc } from './types'

const siteUrl = () => process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
// Đường dẫn trang quản trị
const ADMIN_BASE = process.env.ADMIN_BASE_PATH || '/admin'
const esc = (s: unknown) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

const serviceLabel = (v?: string) => SERVICE_OPTIONS.find((o) => o.value === v)?.label ?? v ?? '—'

const table = (rows: [string, unknown][]) =>
  `<table cellpadding="6" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">${rows
    .filter(([, v]) => v !== undefined && v !== null && v !== '')
    .map(
      ([k, v]) =>
        `<tr><td style="color:#5F6168;border-bottom:1px solid #E4E4E7">${esc(k)}</td><td style="border-bottom:1px solid #E4E4E7"><b>${esc(v)}</b></td></tr>`,
    )
    .join('')}</table>`

async function recipients(payload: Payload, key: 'quoteEmails' | 'applicationEmails') {
  const settings = (await payload.findGlobal({ slug: 'site-settings', overrideAccess: true })) as AnyDoc
  const list: string[] = (settings?.[key] ?? []).map((r: AnyDoc) => r.email).filter(Boolean)
  if (!list.length && settings?.email) list.push(settings.email)
  return { list, zaloEnabled: settings?.zaloEnabled !== false }
}

export async function notifyNewQuote(payload: Payload, doc: AnyDoc) {
  const { list, zaloEnabled } = await recipients(payload, 'quoteEmails')
  const adminLink = `${siteUrl()}${ADMIN_BASE}/lead/${doc.id}`
  const d = doc.details ?? {}
  const rows: [string, unknown][] = [
    ['Dịch vụ', serviceLabel(doc.service)],
    ['Họ tên', doc.name],
    ['Số điện thoại', doc.phone],
    ['Công ty', doc.company],
    ['Email', doc.email],
    ['Liên hệ qua', doc.contactPreference],
    ['Loại mục tiêu', d.targetType],
    ['Địa chỉ', d.address],
    ['Số chốt', d.posts],
    ['Số ca/ngày', d.shifts],
    ['Bắt đầu', d.startDate ? new Date(d.startDate).toLocaleDateString('vi-VN') : undefined],
    ['Thời hạn', d.duration],
    ['Ghi chú', doc.message],
    ['Trang gửi', doc.tracking?.page],
  ]

  const tasks: Promise<unknown>[] = []
  if (list.length) {
    tasks.push(
      payload.sendEmail({
        to: list,
        subject: `[Lead mới] ${serviceLabel(doc.service)} – ${doc.name} – ${doc.phone}`,
        html: `<h2 style="font-family:Arial;color:#D71920">Yêu cầu báo giá mới</h2>${table(rows)}<p><a href="${adminLink}">Mở trong trang quản trị →</a></p>`,
      }),
    )
  }
  if (doc.email) {
    tasks.push(
      payload.sendEmail({
        to: doc.email,
        subject: 'Bảo Vệ Thăng Long đã nhận yêu cầu báo giá của bạn',
        html: `<p>Chào ${esc(doc.name)},</p><p>Cảm ơn bạn đã quan tâm dịch vụ <b>${esc(serviceLabel(doc.service))}</b>. Chuyên viên của chúng tôi sẽ liên hệ trong thời gian sớm nhất (cam kết trong 30 phút trong giờ làm việc).</p><p>Hotline 24/7: 098 116 5566</p><p>Trân trọng,<br/>Bảo Vệ Thăng Long</p>`,
      }),
    )
  }
  if (zaloEnabled) {
    tasks.push(
      sendZaloText(
        `🔔 LEAD MỚI – ${serviceLabel(doc.service)}\n👤 ${doc.name}${doc.company ? ` (${doc.company})` : ''}\n📞 ${doc.phone}${d.address ? `\n📍 ${d.address}` : ''}${doc.message ? `\n📝 ${doc.message}` : ''}\n➡️ ${adminLink}`,
      ),
    )
  }
  await Promise.allSettled(tasks)
}

export async function notifyNewApplication(payload: Payload, doc: AnyDoc) {
  const { list, zaloEnabled } = await recipients(payload, 'applicationEmails')
  const adminLink = `${siteUrl()}${ADMIN_BASE}/ung-vien/${doc.id}`
  let jobTitle = 'Đăng ký nhận việc'
  if (doc.job) {
    const id = typeof doc.job === 'object' ? doc.job.id : doc.job
    const job = await payload.findByID({ collection: 'jobs', id, overrideAccess: true, depth: 0 }).catch(() => null)
    if (job) jobTitle = (job as AnyDoc).title
  }
  const rows: [string, unknown][] = [
    ['Vị trí', jobTitle],
    ['Họ tên', doc.name],
    ['Số điện thoại', doc.phone],
    ['Năm sinh', doc.birthYear],
    ['Khu vực', doc.area],
    ['Chiều cao', doc.height ? `${doc.height} cm` : undefined],
    ['Cân nặng', doc.weight ? `${doc.weight} kg` : undefined],
    ['Lời nhắn', doc.message],
    ['Có CV', doc.cv ? 'Có' : 'Không'],
  ]
  const tasks: Promise<unknown>[] = []
  if (list.length) {
    tasks.push(
      payload.sendEmail({
        to: list,
        subject: `[Ứng viên mới] ${jobTitle} – ${doc.name} – ${doc.phone}`,
        html: `<h2 style="font-family:Arial;color:#D71920">Hồ sơ ứng tuyển mới</h2>${table(rows)}<p><a href="${adminLink}">Mở hồ sơ →</a></p>`,
      }),
    )
  }
  if (zaloEnabled) {
    tasks.push(
      sendZaloText(`👷 ỨNG VIÊN MỚI – ${jobTitle}\n👤 ${doc.name}\n📞 ${doc.phone}${doc.area ? `\n📍 ${doc.area}` : ''}\n➡️ ${adminLink}`),
    )
  }
  await Promise.allSettled(tasks)
}
