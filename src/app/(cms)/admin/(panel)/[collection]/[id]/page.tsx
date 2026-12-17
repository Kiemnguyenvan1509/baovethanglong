import { notFound } from 'next/navigation'
import { formPropsFor, loadCollection } from '@/admin/load'
import { getPath } from '@/admin/server'
import { DocForm } from '@/admin/ui/DocForm'
import type { AnyDoc } from '@/lib/types'

type Props = { params: Promise<{ collection: string; id: string }> }

export const metadata = { title: 'Sửa nội dung' }

export default async function EditDocPage({ params }: Props) {
  const { collection, id } = await params
  const { def, payload, fullUser } = await loadCollection(collection)
  const doc = await payload
    .findByID({ collection: def.slug as never, id, depth: 1, draft: def.drafts ? true : undefined, user: fullUser, overrideAccess: false })
    .catch(() => null)
  if (!doc) notFound()
  const d = doc as AnyDoc
  const fp = await formPropsFor(def, d, payload, fullUser)
  const published = !def.drafts || d._status === 'published'
  return (
    <DocForm
      collectionKey={def.key}
      label={def.label}
      singular={def.singular}
      id={String(d.id)}
      title={String(getPath(d, def.titleField) || `#${d.id}`)}
      description={
        def.publicPath ? 'Chỉnh sửa thông tin và bấm Lưu để cập nhật ngay lên website.' : 'Chỉnh sửa thông tin rồi bấm Lưu.'
      }
      fields={def.fields}
      canCreate={def.canCreate !== false}
      {...fp}
      publicUrl={published ? fp.publicUrl : null}
    />
  )
}
