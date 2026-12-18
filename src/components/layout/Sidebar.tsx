import { NavLink } from "react-router-dom"
import { cn } from "@/lib/utils"
import type { NavItem } from "@/config/navigation"

interface SidebarProps {
  navItems: NavItem[]
  onNavigate?: () => void
}

export default function Sidebar({ navItems, onNavigate }: SidebarProps) {
  return (
    <div className="flex h-full flex-col bg-primary text-primary-foreground">
      <div className="flex h-14 items-center px-5 text-lg font-bold">
        JobConnect
      </div>

      <nav className="flex-1 space-y-1 px-3 py-2">
        {navItems.map(({ label, to, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors",
                isActive
                  ? "bg-white/15 font-medium"
                  : "text-primary-foreground/75 hover:bg-white/10 hover:text-primary-foreground"
              )
            }
          >
            <Icon className="h-4 w-4" />
            {label}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}