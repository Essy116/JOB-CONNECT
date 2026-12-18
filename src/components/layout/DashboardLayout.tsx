import { useState } from "react"
import { Outlet } from "react-router-dom"
import Sidebar from "./Sidebar"
import DashboardHeader from "./DashboardHeader"
import type { NavItem } from "@/config/navigation"

interface DashboardLayoutProps {
  navItems: NavItem[]
}

export default function DashboardLayout({ navItems }: DashboardLayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-muted/40">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 hidden w-60 md:block">
        <Sidebar navItems={navItems} />
      </aside>

      {/* Mobile sidebar */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
          <aside className="absolute inset-y-0 left-0 w-60">
            <Sidebar navItems={navItems} onNavigate={() => setMenuOpen(false)} />
          </aside>
        </div>
      )}

      <div className="md:pl-60">
        <DashboardHeader onMenuClick={() => setMenuOpen(true)} />
        <main className="mx-auto max-w-6xl p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}