import { useState } from "react"
import { Outlet, useNavigate } from "react-router-dom"
import DashboardLayout from "./DashboardLayout"
import { useAuth } from "@/hooks/useAuth"

export default function AdminLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)

  return (
    <DashboardLayout
      role="admin"
      userName={user?.fullName ?? ""}
      userEmail={user?.email ?? ""}
      sidebarOpen={open}
      onSidebarToggle={() => setOpen(!open)}
      onProfileClick={() => {}}
      onSettingsClick={() => navigate("/admin/settings")}
      onLogout={() => { logout(); navigate("/login") }}
    >
      <Outlet />
    </DashboardLayout>
  )
}