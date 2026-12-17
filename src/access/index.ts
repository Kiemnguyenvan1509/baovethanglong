import type { Access, FieldAccess, PayloadRequest } from 'payload'

export type Role = 'admin' | 'editor' | 'sales' | 'hr'

type UserLike = { roles?: Role[] | null } | null | undefined

export const hasRole = (user: UserLike, ...roles: Role[]): boolean =>
  Boolean(user?.roles?.some((r) => r === 'admin' || roles.includes(r)))

const fromReq =
  (...roles: Role[]) =>
  ({ req }: { req: PayloadRequest }) =>
    hasRole(req.user as UserLike, ...roles)

export const anyone: Access = () => true
export const isAdmin: Access = fromReq()
export const isEditor: Access = fromReq('editor')
export const isSales: Access = fromReq('sales')
export const isHR: Access = fromReq('hr')

/** Public đọc được bản đã xuất bản; người đăng nhập đọc tất cả. */
export const publishedOrLoggedIn: Access = ({ req }) => {
  if (req.user) return true
  return { _status: { equals: 'published' } }
}

/** Ai cũng đọc được bản ghi có trạng thái hiển thị; người đăng nhập đọc tất cả. */
export const visibleOrLoggedIn =
  (field: string): Access =>
  ({ req }) => {
    if (req.user) return true
    return { [field]: { equals: true } }
  }

export const adminFieldOnly: FieldAccess = ({ req }) => hasRole(req.user as UserLike)
