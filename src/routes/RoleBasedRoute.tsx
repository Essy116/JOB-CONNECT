import { Navigate, Outlet, useLocation } from "react-router-dom"
// import { useAuth } from "@/hooks/useAuth"
import { useAuth } from "@/hooks/useAuth"
type UserRole = NonNullable<ReturnType<typeof useAuth>["user"]>["role"]

const homeByRole: Record<UserRole, string> = {
  "job-seeker": "/dashboard",
  employer: "/employer",
  admin: "/admin",
}

interface RoleBasedRouteProps {
  allowedRoles: UserRole[]
}

export default function RoleBasedRoute({ allowedRoles }: RoleBasedRouteProps) {
  const { user, isAuthenticated, isLoading } = useAuth()
  const location = useLocation()

  // Wait for the saved login to be restored, otherwise a refresh sends you away
  if (isLoading) {
    return <p className="p-6 text-muted-foreground">Loading...</p>
  }

  // Not logged in: go to login and remember where they were headed
  if (!isAuthenticated || !user) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />
  }

  // Logged in but wrong area: send them to their own home
  if (!allowedRoles.includes(user.role)) {
    return <Navigate to={homeByRole[user.role]} replace />
  }

  return <Outlet />
}