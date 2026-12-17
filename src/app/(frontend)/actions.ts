'use server'

import { z } from 'zod'
import { getPayloadClient } from '@/lib/data'
import { SERVICE_OPTIONS } from '@/lib/constants'
import type { FormState } from '@/lib/form-types'
import { clientIp, rateLimit, verifyTurnstile } from '@/lib/security'

const phoneRe = /^(0|\+84)(3|5|7|8|9)\d{8}$/
const normalizePhone = (v: string) => v.replace(/[\s.-]/g, '')

const optNum = z.preprocess((v) => (v === '' || v == null ? undefined : Number(v)), z.number().int().min(0).max(10000).optional())
const optStr = (max = 200) => z.preprocess((v) => (v === '' || v == null ? undefined : v), z.string().trim().max(max).optional())

const phone = z
  .string({ required_error: 'Vui lòng nhập số điện thoại' })
  .transform(normalizePhone)
  .refine((v) => phoneRe.test(v), 'Số điện thoại chưa đúng (VD: 0981 165 566)')

const name = z.string({ required_error: 'Vui lòng nhập họ tên' }).trim().min(2, 'Vui lòng nhập họ tên').max(100)

const quoteSchema = z.object({
  kind: z.enum(['quote', 'quick', 'contact']).default('quote'),
  service: z.enum(SERVICE_OPTIONS.map((o) => o.value) as [string, ...string[]]).optional(),
  name,
  phone,
  company: optStr(150),
  email: z.preprocess((v) => (v === '' ? undefined : v), z.string().email('Email chưa đúng định dạng').optional()),
  contactPreference: z.enum(['phone', 'zalo', 'email']).optional(),
  targetType: optStr(),
  address: optStr(300),
  posts: optNum,
  shifts: optNum,
  startDate: optStr(20),
  duration: optStr(100),
  message: optStr(3000),
  consent: z.literal('on', { errorMap: () => ({ message: 'Vui lòng đồng ý chính sách bảo mật' }) }),
  page: optStr(300),
  utmSource: optStr(),
  utmMedium: optStr(),
  utmCampaign: optStr(),
  utmTerm: optStr(),
  gclid: optStr(300),
  landingPage: optStr(500),
  referrer: optStr(500),
})

const fieldErrors = (err: z.ZodError) =>
  Object.fromEntries(err.issues.map((i) => [String(i.path[0]), i.message])) as Record<string, string>

const dbReady = () => Boolean(process.env.DATABASE_URL) && !process.env.DATABASE_URL!.includes('YOUR_PASSWORD')

const SERVER_ERROR =
  'Hệ thống đang bận, yêu cầu chưa được gửi. Vui lòng gọi hotline 098 116 5566 hoặc chat Zalo để được hỗ trợ ngay.'

async function guard(fd: FormData, bucket: string): Promise<FormState | null> {
  // Honeypot: bot thường điền ô ẩn này
  if (fd.get('website')) return { ok: true, message: 'Đã gửi thành công.' }
  const ip = await clientIp()
  if (!rateLimit(`${bucket}:${ip}`)) {
    return { ok: false, message: 'Bạn đã gửi quá nhiều yêu cầu. Vui lòng thử lại sau ít phút hoặc gọi hotline.' }
  }
  if (!(await verifyTurnstile(fd.get('cf-turnstile-response') as string | null, ip))) {
    return { ok: false, message: 'Không xác minh được bạn không phải robot. Vui lòng thử lại.' }
  }
  if (!dbReady()) return { ok: false, message: SERVER_ERROR }
  return null
}

export async function submitQuote(_prev: FormState, fd: FormData): Promise<FormState> {
  const blocked = await guard(fd, 'quote')
  if (blocked) return blocked

  const parsed = quoteSchema.safeParse(Object.fromEntries(fd))
  if (!parsed.success) {
    return { ok: false, errors: fieldErrors(parsed.error), message: 'Vui lòng kiểm tra lại các thông tin được đánh dấu.' }
  }
  const d = parsed.data
  try {
    const payload = await getPayloadClient()
    await payload.create({
      collection: 'quote-requests',
      overrideAccess: true,
      data: {
        kind: d.kind,
        service: d.service as never,
        name: d.name,
        phone: d.phone,
        company: d.company,
        email: d.email,
        contactPreference: d.contactPreference,
        details: {
          targetType: d.targetType,
          address: d.address,
          posts: d.posts,
          shifts: d.shifts,
          startDate: d.startDate ? new Date(d.startDate).toISOString() : undefined,
          duration: d.duration,
        },
        message: d.message,
        consent: true,
        tracking: {
          page: d.page,
          utmSource: d.utmSource,
          utmMedium: d.utmMedium,
          utmCampaign: d.utmCampaign,
          utmTerm: d.utmTerm,
          gclid: d.gclid,
          landingPage: d.landingPage,
          referrer: d.referrer,
        },
      },
    })
    return { ok: true, message: 'Đã tiếp nhận yêu cầu! Chuyên viên sẽ liên hệ với bạn trong vòng 30 phút.' }
  } catch (err) {
    console.error('[submitQuote]', err)
    return { ok: false, message: SERVER_ERROR }
  }
}

const MAX_CV = 5 * 1024 * 1024
const CV_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/heic',
]

const applySchema = z.object({
  jobId: optStr(40),
  name,
  phone,
  birthYear: z.preprocess(
    (v) => (v === '' || v == null ? undefined : Number(v)),
    z
      .number({ invalid_type_error: 'Năm sinh chưa đúng' })
      .int()
      .min(1955, 'Năm sinh chưa đúng')
      .max(new Date().getFullYear() - 18, 'Ứng viên cần đủ 18 tuổi')
      .optional(),
  ),
  area: optStr(150),
  height: optNum,
  weight: optNum,
  message: optStr(2000),
  consent: z.literal('on', { errorMap: () => ({ message: 'Vui lòng đồng ý chính sách bảo mật' }) }),
})

export async function submitApplication(_prev: FormState, fd: FormData): Promise<FormState> {
  const blocked = await guard(fd, 'apply')
  if (blocked) return blocked

  const raw = Object.fromEntries([...fd.entries()].filter(([k]) => k !== 'cv'))
  const parsed = applySchema.safeParse(raw)
  const errors: Record<string, string> = parsed.success ? {} : fieldErrors(parsed.error)

  const file = fd.get('cv')
  const hasFile = file instanceof File && file.size > 0
  if (hasFile) {
    if (file.size > MAX_CV) errors.cv = 'File tối đa 5MB'
    else if (!CV_TYPES.includes(file.type)) errors.cv = 'Chỉ nhận PDF, DOC, DOCX hoặc ảnh JPG/PNG'
  }
  if (!parsed.success || Object.keys(errors).length) {
    return { ok: false, errors, message: 'Vui lòng kiểm tra lại các thông tin được đánh dấu.' }
  }
  const d = parsed.data
  try {
    const payload = await getPayloadClient()
    let cvId: number | string | undefined
    if (hasFile) {
      const ext = (file.name.split('.').pop() || 'bin').toLowerCase().replace(/[^a-z0-9]/g, '')
      const cv = await payload.create({
        collection: 'cv-files',
        overrideAccess: true,
        data: {},
        file: {
          data: Buffer.from(await file.arrayBuffer()),
          mimetype: file.type,
          name: `cv-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`,
          size: file.size,
        },
      })
      cvId = cv.id
    }
    let job: number | undefined
    if (d.jobId && /^\d+$/.test(d.jobId)) job = Number(d.jobId)

    await payload.create({
      collection: 'applications',
      overrideAccess: true,
      data: {
        job,
        name: d.name,
        phone: d.phone,
        birthYear: d.birthYear,
        area: d.area,
        height: d.height,
        weight: d.weight,
        message: d.message,
        cv: cvId as never,
        consent: true,
      },
    })
    return { ok: true, message: 'Nộp hồ sơ thành công! Bộ phận tuyển dụng sẽ gọi lại cho bạn trong 24 giờ.' }
  } catch (err) {
    console.error('[submitApplication]', err)
    return { ok: false, message: SERVER_ERROR }
  }
}
