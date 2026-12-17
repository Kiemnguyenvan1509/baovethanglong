import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { SETTINGS_FIELDS } from '@/admin/settings-schema'
import { requireUser, toFormValues } from '@/admin/server'
import { SettingsForm } from './SettingsForm'

export const metadata: Metadata = { title: 'Thông tin công ty' }

export default async function SettingsPage() {
  const { user, payload, fullUser } = await requireUser()
  if (!user.roles.includes('admin')) redirect('/admin')
  const doc = await payload.findGlobal({ slug: 'site-settings', depth: 1, user: fullUser, overrideAccess: false })
  const initial = await toFormValues({ fields: SETTINGS_FIELDS.flatMap((t) => t.fields) }, doc as unknown as Record<string, unknown>)
  return <SettingsForm initial={initial} tabs={SETTINGS_FIELDS} />
}
