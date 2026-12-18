import { Navigate, Outlet, useLocation } from "react-router-dom"
import { useAuth } from "../hooks/useAuth"

export default function ProtectedRoute() {
  const { isAuthenticated, isLoading } = useAuth()
  const location = useLocation()

  // Wait for the saved login to be restored, otherwise a refresh bounces you to /login
  if (isLoading) {
    return <p className="p-6 text-muted-foreground">Loading...</p>
  }

  if (!isAuthenticated) {
    // Remember where they were going so Login can send them back
    return <Navigate to="/login" state={{ from: location.pathname }} replace />
  }

  return <Outlet />
}