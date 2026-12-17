'use client'

import { Bold, Heading2, Heading3, Italic, Link2, List, ListOrdered, Quote, RemoveFormatting } from 'lucide-react'
import { useEffect, useRef } from 'react'

type Tool = { icon: typeof Bold; label: string; cmd: string; arg?: string }

const TOOLS: Tool[] = [
  { icon: Bold, label: 'Đậm', cmd: 'bold' },
  { icon: Italic, label: 'Nghiêng', cmd: 'italic' },
  { icon: Heading2, label: 'Tiêu đề lớn', cmd: 'formatBlock', arg: 'H2' },
  { icon: Heading3, label: 'Tiêu đề nhỏ', cmd: 'formatBlock', arg: 'H3' },
  { icon: List, label: 'Danh sách', cmd: 'insertUnorderedList' },
  { icon: ListOrdered, label: 'Danh sách số', cmd: 'insertOrderedList' },
  { icon: Quote, label: 'Trích dẫn', cmd: 'formatBlock', arg: 'BLOCKQUOTE' },
  { icon: Link2, label: 'Liên kết', cmd: 'createLink' },
  { icon: RemoveFormatting, label: 'Bỏ định dạng', cmd: 'formatBlock', arg: 'P' },
]

/** Trình soạn thảo đơn giản (HTML) – server chuyển sang định dạng Lexical khi lưu. */
export function RichTextInput({ value, onChange }: { value: string; onChange: (html: string) => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const initial = useRef(value)

  useEffect(() => {
    if (ref.current) ref.current.innerHTML = initial.current || ''
  }, [])

  const run = ({ cmd, arg }: Tool) => {
    const el = ref.current
    if (!el) return
    if (cmd === 'createLink') {
      arg = window.prompt('Nhập đường link (VD: https://… hoặc /bao-gia):') ?? undefined
      if (!arg) return
    }
    el.focus()
    document.execCommand(cmd, false, arg)
    onChange(el.innerHTML)
  }

  return (
    <div className="overflow-hidden rounded-control border border-line focus-within:border-brand-red focus-within:ring-2 focus-within:ring-brand-red/20">
      <div role="toolbar" aria-label="Định dạng văn bản" className="flex flex-wrap gap-1 border-b border-line bg-surface p-1.5">
        {TOOLS.map((t) => (
          <button
            key={t.label}
            type="button"
            title={t.label}
            aria-label={t.label}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => run(t)}
            className="flex size-9 items-center justify-center rounded-sm text-muted hover:bg-card hover:text-ink"
          >
            <t.icon className="size-4" />
          </button>
        ))}
      </div>
      <div
        ref={ref}
        contentEditable
        suppressContentEditableWarning
        data-placeholder="Nhập nội dung…"
        onInput={(e) => onChange((e.target as HTMLDivElement).innerHTML)}
        onPaste={(e) => {
          // Dán chữ thuần để tránh định dạng rác từ Word / web khác
          e.preventDefault()
          document.execCommand('insertText', false, e.clipboardData.getData('text/plain'))
        }}
        className="rte min-h-48 bg-card px-4 py-3 text-body leading-relaxed outline-none"
      />
    </div>
  )
}
