'use client'

import { ArrowLeft, ArrowRight, Check, CircleCheck, Mail, MessageCircle, Minus, Phone, Plus, Send } from 'lucide-react'
import Link from 'next/link'
import { useRef, useState } from 'react'
import { submitQuote } from '@/app/(frontend)/actions'
import { Icon } from '@/components/Icon'
import { cn, zaloHref } from '@/lib/utils'
import { Consent, Field, FormMessage, HiddenMeta, SubmitButton, inputProps, useFormAction } from './FormBits'

type Svc = { slug: string; title: string; icon: string; shortDescription: string }

const STEPS = ['Dịch vụ', 'Thông tin mục tiêu', 'Liên hệ']
const TARGET_TYPES = ['Nhà máy / Kho xưởng', 'Tòa nhà văn phòng', 'Chung cư / Khu dân cư', 'Trường học', 'Bệnh viện', 'Công trình xây dựng', 'Sự kiện', 'Ngân hàng / ATM', 'Cá nhân / VIP', 'Khác']
const DURATIONS = ['Dưới 1 tháng', '3 tháng', '6 tháng', '12 tháng', 'Trên 12 tháng', 'Theo sự kiện / theo ngày']

export function QuoteWizard({ services, initialService, zalo }: { services: Svc[]; initialService?: string; zalo: string }) {
  const { state, onSubmit, pending } = useFormAction(submitQuote)
  const [step, setStep] = useState(initialService ? 1 : 0)
  const [service, setService] = useState(initialService ?? '')
  const [posts, setPosts] = useState(1)
  const [shifts, setShifts] = useState(3)
  const [contactPref, setContactPref] = useState<'phone' | 'zalo' | 'email'>('phone')
  const [stepError, setStepError] = useState('')
  const topRef = useRef<HTMLDivElement>(null)
  const e = state.errors

  const go = (n: number) => {
    if (n > step && step === 0 && !service) {
      setStepError('Vui lòng chọn một dịch vụ')
      return
    }
    setStepError('')
    setStep(n)
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  if (state.ok) {
    return (
      <div className="card flex flex-col items-center gap-5 p-8 text-center md:p-12">
        <span className="flex size-20 items-center justify-center rounded-full bg-accent-soft">
          <CircleCheck className="size-12 text-accent" aria-hidden />
        </span>
        <h2 className="text-h3 font-bold md:text-h2">Cảm ơn bạn!</h2>
        <p className="max-w-md text-body-lg text-muted">{state.message}</p>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Link href="/" className="btn-outline w-full sm:w-auto">
            Về trang chủ
          </Link>
          <a href={zaloHref(zalo)} target="_blank" rel="noopener noreferrer" className="btn w-full bg-zalo text-white sm:w-auto">
            Chat Zalo ngay
          </a>
        </div>
      </div>
    )
  }

  return (
    <div ref={topRef} className="card scroll-mt-28 overflow-hidden">
      {/* Stepper */}
      <div className="border-b border-outline bg-surface-alt px-5 py-4 md:px-8 md:py-6">
        <p className="mb-3 text-label-md font-semibold text-muted md:hidden">
          Bước {step + 1}/{STEPS.length} · {STEPS[step]}
        </p>
        <div className="h-1.5 overflow-hidden rounded-full bg-outline md:hidden">
          <div className="h-full bg-accent transition-all" style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
        </div>
        <ol className="hidden items-center gap-3 md:flex">
          {STEPS.map((label, i) => (
            <li key={label} className="flex flex-1 items-center gap-3">
              <span
                className={cn(
                  'flex size-9 shrink-0 items-center justify-center rounded-full border-2 text-label-lg font-bold',
                  i < step && 'border-accent bg-accent text-on-accent',
                  i === step && 'border-primary bg-primary text-on-primary',
                  i > step && 'border-outline bg-surface text-muted',
                )}
              >
                {i < step ? <Check className="size-4" aria-hidden /> : i + 1}
              </span>
              <span className={cn('text-label-lg font-semibold', i === step ? 'text-primary' : 'text-muted')}>{label}</span>
              {i < STEPS.length - 1 && <span className={cn('h-0.5 flex-1', i < step ? 'bg-accent' : 'bg-outline')} />}
            </li>
          ))}
        </ol>
      </div>

      <form onSubmit={onSubmit} noValidate className="flex flex-col">
        <input type="hidden" name="kind" value="quote" />
        <input type="hidden" name="service" value={service} />
        <input type="hidden" name="posts" value={posts} />
        <input type="hidden" name="shifts" value={shifts} />
        <input type="hidden" name="contactPreference" value={contactPref} />

        <div className="p-5 md:p-8">
          {/* Bước 1 */}
          <fieldset hidden={step !== 0} className="flex flex-col gap-5">
            <legend className="mb-5 text-title-lg font-semibold md:text-h3">Bạn cần dịch vụ nào?</legend>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
              {services.map((s) => {
                const active = service === s.slug
                return (
                  <button
                    key={s.slug}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setService(s.slug)
                      setStepError('')
                    }}
                    className={cn(
                      'relative flex min-h-32 flex-col items-start gap-3 rounded-lg border-2 p-4 text-left transition-all md:min-h-40 md:p-5',
                      active ? 'border-accent bg-accent-soft/50 shadow-soft' : 'border-outline bg-surface hover:border-primary/40',
                    )}
                  >
                    {active && (
                      <span className="absolute top-3 right-3 flex size-6 items-center justify-center rounded-full bg-accent text-on-accent">
                        <Check className="size-4" aria-hidden />
                      </span>
                    )}
                    <span className="flex size-11 items-center justify-center rounded-md bg-primary text-accent">
                      <Icon name={s.icon} className="size-5" />
                    </span>
                    <span className="text-label-lg font-semibold leading-snug md:text-title-md">{s.title}</span>
                    <span className="hidden text-body-sm text-muted md:line-clamp-2">{s.shortDescription}</span>
                  </button>
                )
              })}
              <button
                type="button"
                aria-pressed={service === 'khac'}
                onClick={() => setService('khac')}
                className={cn(
                  'flex min-h-32 flex-col items-start justify-center gap-2 rounded-lg border-2 border-dashed p-4 text-left md:min-h-40',
                  service === 'khac' ? 'border-accent bg-accent-soft/50' : 'border-outline',
                )}
              >
                <span className="text-label-lg font-semibold">Dịch vụ khác</span>
                <span className="text-body-sm text-muted">Mô tả nhu cầu ở bước sau</span>
              </button>
            </div>
            {stepError && <p className="field-error">{stepError}</p>}
          </fieldset>

          {/* Bước 2 */}
          <fieldset hidden={step !== 1} className="grid gap-5 md:grid-cols-2">
            <legend className="mb-5 text-title-lg font-semibold md:text-h3">Thông tin mục tiêu cần bảo vệ</legend>
            <Field label="Loại hình mục tiêu" name="targetType">
              <select {...inputProps('targetType', e)} className="field-input" defaultValue="">
                <option value="">— Chọn loại hình —</option>
                {TARGET_TYPES.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </Field>
            <Field label="Địa chỉ / Khu vực" name="address" error={e?.address}>
              <input {...inputProps('address', e)} type="text" placeholder="VD: KCN Tân Bình, TP.HCM" className="field-input" />
            </Field>
            <div className="flex flex-col gap-1.5">
              <span className="field-label">Số chốt bảo vệ</span>
              <div className="flex items-center gap-3">
                <button type="button" aria-label="Giảm số chốt" onClick={() => setPosts((p) => Math.max(1, p - 1))} className="btn-outline size-12 p-0">
                  <Minus className="size-4" aria-hidden />
                </button>
                <output aria-live="polite" className="min-w-12 text-center text-h3 font-bold tabular-nums">
                  {posts}
                </output>
                <button type="button" aria-label="Tăng số chốt" onClick={() => setPosts((p) => Math.min(200, p + 1))} className="btn-outline size-12 p-0">
                  <Plus className="size-4" aria-hidden />
                </button>
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="field-label">Số ca mỗi ngày</span>
              <div role="radiogroup" aria-label="Số ca mỗi ngày" className="grid grid-cols-3 gap-1 rounded-md bg-surface-alt p-1">
                {[1, 2, 3].map((n) => (
                  <button
                    key={n}
                    type="button"
                    role="radio"
                    aria-checked={shifts === n}
                    onClick={() => setShifts(n)}
                    className={cn('min-h-11 rounded-sm text-label-lg font-semibold', shifts === n ? 'bg-primary text-on-primary shadow-sm' : 'text-muted')}
                  >
                    {n} ca{n === 3 ? ' (24/7)' : ''}
                  </button>
                ))}
              </div>
            </div>
            <Field label="Ngày dự kiến bắt đầu" name="startDate">
              <input {...inputProps('startDate', e)} type="date" className="field-input" />
            </Field>
            <Field label="Thời hạn hợp đồng" name="duration">
              <select {...inputProps('duration', e)} className="field-input" defaultValue="">
                <option value="">— Chọn thời hạn —</option>
                {DURATIONS.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </Field>
            <Field label="Ghi chú thêm" name="message" className="md:col-span-2" error={e?.message}>
              <textarea {...inputProps('message', e)} rows={4} placeholder="Yêu cầu đặc biệt, giờ trực, đặc điểm mục tiêu..." className="field-input py-3" />
            </Field>
          </fieldset>

          {/* Bước 3 */}
          <fieldset hidden={step !== 2} className="grid gap-5 md:grid-cols-2">
            <legend className="mb-5 text-title-lg font-semibold md:text-h3">Thông tin liên hệ</legend>
            <Field label="Họ tên" name="name" required error={e?.name}>
              <input {...inputProps('name', e)} type="text" autoComplete="name" placeholder="Nguyễn Văn A" className="field-input" />
            </Field>
            <Field label="Công ty" name="company">
              <input {...inputProps('company', e)} type="text" autoComplete="organization" placeholder="Tên doanh nghiệp (nếu có)" className="field-input" />
            </Field>
            <Field label="Số điện thoại" name="phone" required error={e?.phone}>
              <input {...inputProps('phone', e)} type="tel" inputMode="tel" autoComplete="tel" placeholder="0981 165 566" className="field-input tabular-nums" />
            </Field>
            <Field label="Email" name="email" error={e?.email}>
              <input {...inputProps('email', e)} type="email" inputMode="email" autoComplete="email" placeholder="email@congty.vn" className="field-input" />
            </Field>
            <div className="flex flex-col gap-2 md:col-span-2">
              <span className="field-label">Bạn muốn được liên hệ qua</span>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    ['phone', 'Gọi điện', Phone],
                    ['zalo', 'Zalo', MessageCircle],
                    ['email', 'Email', Mail],
                  ] as const
                ).map(([v, label, Ico]) => (
                  <button
                    key={v}
                    type="button"
                    aria-pressed={contactPref === v}
                    onClick={() => setContactPref(v)}
                    className={cn(
                      'inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-label-lg font-semibold',
                      contactPref === v ? 'border-primary bg-primary text-on-primary' : 'border-outline bg-surface text-on-surface',
                    )}
                  >
                    <Ico className="size-4" aria-hidden /> {label}
                  </button>
                ))}
              </div>
            </div>
            <div className="md:col-span-2">
              <Consent error={e?.consent} />
            </div>
          </fieldset>
          <HiddenMeta />
          <div className="mt-5">
            <FormMessage ok={state.ok} message={state.message} />
          </div>
        </div>

        {/* Điều hướng – dính đáy trên mobile */}
        <div className="sticky bottom-0 z-10 flex gap-3 border-t border-outline bg-surface/95 p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] backdrop-blur-md md:static md:px-8 md:pb-6">
          {step > 0 && (
            <button type="button" onClick={() => go(step - 1)} className="btn-ghost flex-1 md:flex-none">
              <ArrowLeft className="size-4" aria-hidden /> Quay lại
            </button>
          )}
          {step < STEPS.length - 1 ? (
            <button type="button" onClick={() => go(step + 1)} className="btn-primary flex-[2] md:ml-auto md:flex-none md:px-10">
              Tiếp tục <ArrowRight className="size-4" aria-hidden />
            </button>
          ) : (
            <SubmitButton pending={pending} className="flex-[2] md:ml-auto md:w-auto md:px-10">
              Gửi yêu cầu báo giá <Send className="size-4" aria-hidden />
            </SubmitButton>
          )}
        </div>
      </form>
    </div>
  )
}
