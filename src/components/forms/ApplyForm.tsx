'use client'

import { Camera, CircleCheck, FileUp, Send, X } from 'lucide-react'
import { useRef, useState } from 'react'
import { submitApplication } from '@/app/(frontend)/actions'
import { Consent, Field, FormMessage, HiddenMeta, SubmitButton, inputProps, useFormAction } from './FormBits'

const MAX = 5 * 1024 * 1024

export function ApplyForm({ jobId, jobTitle, compact }: { jobId?: string | number; jobTitle?: string; compact?: boolean }) {
  const { state, onSubmit, pending } = useFormAction(submitApplication)
  const [fileName, setFileName] = useState('')
  const [fileError, setFileError] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)
  const camRef = useRef<HTMLInputElement>(null)
  const e = state.errors

  // Hai input (chọn file / chụp ảnh) – chỉ giữ 1 file, gắn vào ô "cv" khi gửi
  const onPick = (input: HTMLInputElement, other: HTMLInputElement | null) => {
    const f = input.files?.[0]
    if (!f) return
    if (f.size > MAX) {
      setFileError('File tối đa 5MB')
      input.value = ''
      return
    }
    setFileError('')
    setFileName(f.name)
    if (other) other.value = ''
    input.name = 'cv'
    if (other) other.name = ''
  }

  const clearFile = () => {
    setFileName('')
    if (fileRef.current) fileRef.current.value = ''
    if (camRef.current) camRef.current.value = ''
  }

  if (state.ok) {
    return (
      <div className="flex flex-col items-center gap-3 py-8 text-center">
        <CircleCheck className="size-14 text-success" aria-hidden />
        <p className="text-title-lg font-semibold">Nộp hồ sơ thành công!</p>
        <p className="text-muted">{state.message}</p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
      {jobId && <input type="hidden" name="jobId" value={String(jobId)} />}
      {jobTitle && <p className="rounded-md bg-primary-soft px-4 py-3 text-body-sm text-primary">Ứng tuyển: <b>{jobTitle}</b></p>}
      <Field label="Họ tên" name="name" required error={e?.name}>
        <input {...inputProps('name', e)} type="text" autoComplete="name" placeholder="Nguyễn Văn A" className="field-input" />
      </Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Năm sinh" name="birthYear" error={e?.birthYear}>
          <input {...inputProps('birthYear', e)} type="number" inputMode="numeric" placeholder="1998" className="field-input tabular-nums" />
        </Field>
        <Field label="Số điện thoại" name="phone" required error={e?.phone}>
          <input {...inputProps('phone', e)} type="tel" inputMode="tel" autoComplete="tel" placeholder="09xx xxx xxx" className="field-input tabular-nums" />
        </Field>
      </div>
      <Field label="Khu vực mong muốn làm việc" name="area" error={e?.area}>
        <input {...inputProps('area', e)} type="text" placeholder="VD: Thủ Đức, Bình Dương..." className="field-input" />
      </Field>
      {!compact && (
        <div className="grid grid-cols-2 gap-3">
          <Field label="Chiều cao (cm)" name="height">
            <input {...inputProps('height', e)} type="number" inputMode="numeric" placeholder="170" className="field-input" />
          </Field>
          <Field label="Cân nặng (kg)" name="weight">
            <input {...inputProps('weight', e)} type="number" inputMode="numeric" placeholder="65" className="field-input" />
          </Field>
        </div>
      )}
      <div className="flex flex-col gap-2">
        <span className="field-label">CV / hồ sơ (không bắt buộc)</span>
        <div className="grid grid-cols-2 gap-3">
          <button type="button" onClick={() => camRef.current?.click()} className="btn-outline min-h-14 flex-col gap-1 px-2 md:flex-row">
            <Camera className="size-5 text-accent" aria-hidden /> Chụp ảnh CV
          </button>
          <button type="button" onClick={() => fileRef.current?.click()} className="btn-outline min-h-14 flex-col gap-1 px-2 md:flex-row">
            <FileUp className="size-5 text-accent" aria-hidden /> Chọn file
          </button>
        </div>
        <input ref={camRef} type="file" accept="image/*" capture="environment" className="sr-only" tabIndex={-1} onChange={(ev) => onPick(ev.currentTarget, fileRef.current)} />
        <input
          ref={fileRef}
          type="file"
          accept=".pdf,.doc,.docx,image/*"
          className="sr-only"
          tabIndex={-1}
          onChange={(ev) => onPick(ev.currentTarget, camRef.current)}
        />
        {fileName ? (
          <p className="flex items-center justify-between gap-2 rounded-md bg-surface-alt px-3 py-2 text-body-sm">
            <span className="truncate">📎 {fileName}</span>
            <button type="button" onClick={clearFile} aria-label="Bỏ file" className="flex size-9 items-center justify-center rounded-full hover:bg-outline">
              <X className="size-4" aria-hidden />
            </button>
          </p>
        ) : (
          <p className="text-body-sm text-muted">PDF, DOC, JPG – tối đa 5MB</p>
        )}
        {(fileError || e?.cv) && <p className="field-error">{fileError || e?.cv}</p>}
      </div>
      {!compact && (
        <Field label="Lời nhắn" name="message">
          <textarea {...inputProps('message', e)} rows={3} placeholder="Kinh nghiệm, thời gian có thể đi làm..." className="field-input py-3" />
        </Field>
      )}
      <Consent error={e?.consent} />
      <HiddenMeta />
      <FormMessage ok={state.ok} message={state.message} />
      <SubmitButton pending={pending}>
        Nộp hồ sơ <Send className="size-4" aria-hidden />
      </SubmitButton>
    </form>
  )
}
