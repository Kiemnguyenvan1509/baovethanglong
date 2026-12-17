'use client'

import { CircleCheck, Phone, Send } from 'lucide-react'
import { submitQuote } from '@/app/(frontend)/actions'
import { SERVICE_OPTIONS } from '@/lib/constants'
import { cn } from '@/lib/utils'
import { Consent, Field, FormMessage, HiddenMeta, SubmitButton, inputProps, useFormAction } from './FormBits'

/** Form báo giá nhanh (hero trang chủ, sidebar dịch vụ). dark = nền navy kính mờ. */
export function QuickQuoteForm({
  dark,
  defaultService,
  extraField,
  title = 'Báo giá nhanh trong 30 phút',
  desc = 'Để lại thông tin, chuyên viên an ninh sẽ khảo sát và gửi phương án tối ưu.',
}: {
  dark?: boolean
  defaultService?: string
  extraField?: 'posts'
  title?: string
  desc?: string
}) {
  const { state, onSubmit, pending } = useFormAction(submitQuote)
  const e = state.errors
  const inputCls = cn('field-input', dark && 'border-outline-dark bg-primary/80 text-on-primary placeholder:text-on-dark-muted/60')

  if (state.ok) {
    return (
      <div className={cn('flex flex-col items-center gap-3 py-6 text-center', dark ? 'text-on-primary' : 'text-on-surface')}>
        <CircleCheck className="size-14 text-accent" aria-hidden />
        <p className="text-title-lg font-semibold">Cảm ơn bạn!</p>
        <p className={dark ? 'text-on-dark-muted' : 'text-muted'}>{state.message}</p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="relative flex flex-col gap-4" noValidate>
      <div>
        <div className="mb-2 flex items-center gap-3">
          <span className="h-6 w-1.5 rounded-full bg-accent" aria-hidden />
          <h2 className={cn('text-title-lg font-semibold md:text-h3', dark ? 'text-on-primary' : 'text-on-surface')}>{title}</h2>
        </div>
        <p className={cn('text-body-sm', dark ? 'text-on-dark-muted' : 'text-muted')}>{desc}</p>
      </div>
      <input type="hidden" name="kind" value="quick" />
      <Field label="Họ tên" name="name" required dark={dark} error={e?.name}>
        <input {...inputProps('name', e)} type="text" autoComplete="name" required placeholder="Nhập họ và tên của bạn" className={inputCls} />
      </Field>
      <Field label="Số điện thoại" name="phone" required dark={dark} error={e?.phone}>
        <div className="relative">
          <Phone className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-accent" aria-hidden />
          <input
            {...inputProps('phone', e)}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            placeholder="0981 165 566"
            className={cn(inputCls, 'pl-10 tabular-nums')}
          />
        </div>
      </Field>
      <Field label="Dịch vụ quan tâm" name="service" dark={dark}>
        <select {...inputProps('service', e)} defaultValue={defaultService ?? SERVICE_OPTIONS[0].value} className={inputCls}>
          {SERVICE_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </Field>
      {extraField === 'posts' && (
        <Field label="Số chốt cần bảo vệ" name="posts" dark={dark} error={e?.posts}>
          <input {...inputProps('posts', e)} type="number" inputMode="numeric" min={1} placeholder="VD: 2" className={inputCls} />
        </Field>
      )}
      <Consent dark={dark} error={e?.consent} />
      <HiddenMeta />
      <FormMessage ok={state.ok} message={state.message} dark={dark} />
      <SubmitButton pending={pending} className="mt-1 shadow-md">
        Gửi yêu cầu <Send className="size-4" aria-hidden />
      </SubmitButton>
    </form>
  )
}
