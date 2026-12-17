'use client'

import { CircleCheck, Send } from 'lucide-react'
import { submitQuote } from '@/app/(frontend)/actions'
import { SERVICE_OPTIONS } from '@/lib/constants'
import { Consent, Field, FormMessage, HiddenMeta, SubmitButton, inputProps, useFormAction } from './FormBits'

export function ContactForm() {
  const { state, onSubmit, pending } = useFormAction(submitQuote)
  const e = state.errors

  if (state.ok) {
    return (
      <div className="flex flex-col items-center gap-3 py-10 text-center">
        <CircleCheck className="size-14 text-success" aria-hidden />
        <p className="text-title-lg font-semibold">Đã gửi tin nhắn!</p>
        <p className="text-muted">{state.message}</p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4 md:grid-cols-2">
      <input type="hidden" name="kind" value="contact" />
      <Field label="Họ tên" name="name" required error={e?.name}>
        <input {...inputProps('name', e)} type="text" autoComplete="name" placeholder="Nguyễn Văn A" className="field-input" />
      </Field>
      <Field label="Số điện thoại" name="phone" required error={e?.phone}>
        <input {...inputProps('phone', e)} type="tel" inputMode="tel" autoComplete="tel" placeholder="0981 165 566" className="field-input tabular-nums" />
      </Field>
      <Field label="Email" name="email" error={e?.email}>
        <input {...inputProps('email', e)} type="email" inputMode="email" autoComplete="email" placeholder="email@congty.vn" className="field-input" />
      </Field>
      <Field label="Dịch vụ quan tâm" name="service">
        <select {...inputProps('service', e)} className="field-input" defaultValue="khac">
          {SERVICE_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Nội dung" name="message" className="md:col-span-2" error={e?.message}>
        <textarea {...inputProps('message', e)} rows={5} placeholder="Bạn cần chúng tôi hỗ trợ điều gì?" className="field-input py-3" />
      </Field>
      <div className="md:col-span-2">
        <Consent error={e?.consent} />
      </div>
      <HiddenMeta />
      <div className="flex flex-col gap-3 md:col-span-2">
        <FormMessage ok={state.ok} message={state.message} />
        <SubmitButton pending={pending} className="md:w-auto md:self-start md:px-10">
          Gửi tin nhắn <Send className="size-4" aria-hidden />
        </SubmitButton>
      </div>
    </form>
  )
}
