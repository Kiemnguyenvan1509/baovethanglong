import {
  Award,
  Building2,
  CalendarCheck,
  GraduationCap,
  Landmark,
  ShieldCheck,
  Truck,
  UserCheck,
  type LucideIcon,
  type LucideProps,
} from 'lucide-react'

const ICONS: Record<string, LucideIcon> = {
  'building-2': Building2,
  'calendar-check': CalendarCheck,
  truck: Truck,
  landmark: Landmark,
  'user-check': UserCheck,
  'graduation-cap': GraduationCap,
  'shield-check': ShieldCheck,
  award: Award,
}

export function Icon({ name, ...props }: { name: string } & LucideProps) {
  const Cmp = ICONS[name] ?? ShieldCheck
  return <Cmp aria-hidden {...props} />
}
