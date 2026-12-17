import {
  BadgeCheck,
  BarChart3,
  Briefcase,
  Building,
  Factory,
  FileBadge,
  Folder,
  Home,
  IdCard,
  Image as ImageIcon,
  Inbox,
  Megaphone,
  Newspaper,
  Phone,
  Shield,
  Star,
  UserCog,
  Users,
  type LucideIcon,
  type LucideProps,
} from 'lucide-react'

const MAP: Record<string, LucideIcon> = {
  shield: Shield,
  factory: Factory,
  briefcase: Briefcase,
  newspaper: Newspaper,
  folder: Folder,
  star: Star,
  'badge-check': BadgeCheck,
  megaphone: Megaphone,
  inbox: Inbox,
  'id-card': IdCard,
  users: Users,
  home: Home,
  image: ImageIcon,
  building: Building,
  account: UserCog,
  phone: Phone,
  'bar-chart': BarChart3,
  'file-badge': FileBadge,
}

export function AdminIcon({ name, ...p }: { name: string } & LucideProps) {
  const C = MAP[name] ?? Folder
  return <C aria-hidden {...p} />
}
