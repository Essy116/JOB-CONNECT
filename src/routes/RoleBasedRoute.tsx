import { Navigate, Outlet } from "react-router-dom"
import { useAuth } from "@/hooks/useAuth"
import type { UserRole } from "@/types/auth"

const homeByRole: Record<UserRole, string> = {
  "job-seeker": "/dashboard",
  employer: "/employer",
  admin: "/admin",
}

interface RoleBasedRouteProps {
  allowedRoles: UserRole[]
}

export default function RoleBasedRoute({ allowedRoles }: RoleBasedRouteProps) {
  const { user } = useAuth()

  if (!user) return <Navigate to="/login" replace />

  // Logged in but wrong area: send them to their own home, not a dead end
  if (!allowedRoles.includes(user.role)) {
    return <Navigate to={homeByRole[user.role]} replace />
  }

  return <Outlet />
}