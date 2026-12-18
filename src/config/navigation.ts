import {
  LayoutDashboard,
  Users,
  Building2,
  BriefcaseBusiness,
  FileText,
  Tags,
  TrendingUp,
  Settings,
  type LucideIcon,
} from "lucide-react"

export interface NavItem {
  label: string
  to: string
  icon: LucideIcon
}

export const adminNav: NavItem[] = [
  { label: "Dashboard", to: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Users", to: "/admin/users", icon: Users },
  { label: "Employers", to: "/admin/employers", icon: Building2 },
  { label: "Jobs", to: "/admin/jobs", icon: BriefcaseBusiness },
  { label: "Applications", to: "/admin/applications", icon: FileText },
  { label: "Categories", to: "/admin/categories", icon: Tags },
  { label: "Analytics", to: "/admin/analytics", icon: TrendingUp },
  { label: "Settings", to: "/admin/settings", icon: Settings },
]