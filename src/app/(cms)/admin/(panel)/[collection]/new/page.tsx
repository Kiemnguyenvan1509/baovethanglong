import { redirect } from 'next/navigation'
import { formPropsFor, loadCollection } from '@/admin/load'
import { getCollection } from '@/admin/schema'
import { DocForm } from '@/admin/ui/DocForm'

type Props = { params: Promise<{ collection: string }> }

export async function generateMetadata({ params }: Props) {
  return { title: `Thêm mới – ${getCollection((await params).collection)?.label ?? ''}` }
}

export default async function NewDocPage({ params }: Props) {
  const { collection } = await params
  const { def, payload, fullUser } = await loadCollection(collection)
  if (def.canCreate === false) redirect(`/admin/${def.key}`)
  const fp = await formPropsFor(def, null, payload, fullUser)
  // Giá trị mặc định hợp lý cho bản ghi mới
  if (def.drafts) fp.initial._status = 'published'
  if (def.slug === 'jobs') fp.initial.status = 'open'
  if (def.slug === 'testimonials') fp.initial.rating = 5
  return (
    <DocForm
      collectionKey={def.key}
      label={def.label}
      singular={def.singular}
      id={null}
      title="Thêm mới"
      description={`Điền thông tin rồi bấm Lưu để đăng ${def.singular} lên website.`}
      fields={def.fields}
      canCreate
      {...fp}
      publicUrl={null}
    />
  )
}
