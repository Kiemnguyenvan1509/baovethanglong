'use client'

import { CircleAlert, LoaderCircle } from 'lucide-react'
import Link from 'next/link'
import Script from 'next/script'
import { startTransition, useActionState, useEffect, useRef } from 'react'
import type { FormState } from '@/lib/form-types'
import { initialFormState } from '@/lib/form-types'
import { captureAttribution, getAttribution, track } from '@/lib/analytics'
import { cn } from '@/lib/utils'

export function Field({
  label,
  name,
  error,
  required,
  dark,
  children,
  hint,
  className,
}: {
  label: string
  name: string
  error?: string
  required?: boolean
  dark?: boolean
  hint?: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label htmlFor={name} className={cn('field-label', dark && 'text-on-primary')}>
        {label}
        {required && <span className="text-error"> *</span>}
      </label>
      {children}
      {hint && !error && <p className={cn('text-body-sm', dark ? 'text-on-dark-muted' : 'text-muted')}>{hint}</p>}
      {error && (
        <p id={`${name}-error`} className={cn('field-error flex items-center gap-1.5', dark && 'text-[#ffb4ab]')}>
          <CircleAlert className="size-4 shrink-0" aria-hidden />
          {error}
        </p>
      )}
    </div>
  )
}

export const inputProps = (name: string, errors?: Record<string, string>) => ({
  id: name,
  name,
  'aria-invalid': errors?.[name] ? true : undefined,
  'aria-describedby': errors?.[name] ? `${name}-error` : undefined,
})

export function Consent({ error, dark }: { error?: string; dark?: boolean }) {
  return (
    <div className="flex flex-col gap-1">
      <label className={cn('flex min-h-11 cursor-pointer items-start gap-3 text-body-sm', dark ? 'text-on-dark-muted' : 'text-muted')}>
        <input type="checkbox" name="consent" required defaultChecked className="mt-0.5 size-5 shrink-0 accent-[#D71920]" />
        <span>
          Tôi đồng ý với{' '}
          <Link href="/chinh-sach-bao-mat" target="_blank" className={cn('underline underline-offset-2', dark ? 'text-accent' : 'text-primary')}>
            Chính sách bảo mật
          </Link>{' '}
          và cho phép Bảo Vệ Thăng Long liên hệ tư vấn.
        </span>
      </label>
      {error && <p className="field-error">{error}</p>}
    </div>
  )
}

/** Ô ẩn bẫy bot + nguồn truy cập (trang gửi, UTM, gclid, trang đích đầu tiên, referrer). */
const META_FIELDS = ['page', 'utmSource', 'utmMedium', 'utmCampaign', 'utmTerm', 'gclid', 'landingPage', 'referrer'] as const

export function HiddenMeta() {
  const box = useRef<HTMLSpanElement>(null)
  // Điền giá trị vào các ô ẩn sau khi trang tải (dữ liệu nằm ở localStorage/URL nên chỉ đọc được phía trình duyệt)
  useEffect(() => {
    captureAttribution()
    const a: Record<string, unknown> = { ...getAttribution(), page: window.location.pathname }
    box.current?.querySelectorAll<HTMLInputElement>('input').forEach((el) => {
      el.value = String(a[el.name] ?? '')
    })
  }, [])
  return (
    <>
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <span ref={box} hidden>
        {META_FIELDS.map((k) => (
          <input key={k} type="hidden" name={k} defaultValue="" />
        ))}
      </span>
      <Turnstile />
    </>
  )
}

function Turnstile() {
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY
  if (!siteKey) return null
  return (
    <>
      <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />
      <div className="cf-turnstile" data-sitekey={siteKey} data-size="flexible" data-language="vi" />
    </>
  )
}

export function SubmitButton({ children, className, pending }: { children: React.ReactNode; className?: string; pending?: boolean }) {
  return (
    <button type="submit" disabled={pending} className={cn('btn-primary w-full', className)}>
      {pending ? (
        <>
          <LoaderCircle className="size-4 animate-spin" aria-hidden /> Đang gửi...
        </>
      ) : (
        children
      )}
    </button>
  )
}

export function FormMessage({ ok, message, dark }: { ok: boolean; message?: string; dark?: boolean }) {
  if (!message) return null
  return (
    <p
      role={ok ? 'status' : 'alert'}
      className={cn(
        'rounded-md px-4 py-3 text-body-sm',
        ok ? 'bg-success/10 text-success' : dark ? 'bg-error/20 text-[#ffdad6]' : 'bg-error-soft text-error',
      )}
    >
      {message}
    </p>
  )
}

/**
 * Gửi form qua Server Action mà KHÔNG reset các ô đã nhập khi có lỗi
 * (mặc định React 19 reset form sau mỗi lần action chạy).
 */
export function useFormAction(action: (prev: FormState, fd: FormData) => Promise<FormState>) {
  const [state, run, pending] = useActionState(action, initialFormState)
  const lastForm = useRef<{ type: string; service: string }>({ type: '', service: '' })
  useEffect(() => {
    if (state.ok && lastForm.current.type) {
      track(lastForm.current.type === 'apply' ? 'submit_application' : 'generate_lead', {
        form_type: lastForm.current.type,
        service: lastForm.current.service,
        page: window.location.pathname,
      })
      lastForm.current.type = ''
    }
  }, [state])
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    lastForm.current = { type: String(fd.get('kind') ?? (fd.has('birthYear') ? 'apply' : 'quote')), service: String(fd.get('service') ?? '') }
    startTransition(() => run(fd))
  }
  return { state, onSubmit, pending }
}
