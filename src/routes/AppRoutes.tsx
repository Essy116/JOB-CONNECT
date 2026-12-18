import { Routes, Route, Link } from "react-router-dom"
import ProtectedRoute from "./ProtectedRoute"
import RoleBasedRoute from "./RoleBasedRoute"

// import JobsPage from "@/pages/JobsPage"
import Login from "../pages/auth/Login"
import Register from "../pages/auth/Register"
import ForgotPassword from "../pages/auth/ForgotPassword"
import ResetPassword from "../pages/auth/ResetPassword"
import VerifyEmail from "../pages/auth/VerifyEmail"

// import JobSeekerDashboard from "@/pages/JobSeekerDashboard"
// import EmployerDashboard from "@/pages/EmployerDashboard"
import AdminDashboard from "@/pages/admin/Dashboard"
import DashboardLayout from "@/components/layout/DashboardLayout"
import { adminNav } from "@/config/navigation"
import AdminUsers from "@/pages/admin/Users"
import AdminEmployers from "@/pages/admin/Employers"
import AdminJobs from "@/pages/admin/Jobs"
import AdminApplications from "@/pages/admin/Applications"
import AdminCategories from "@/pages/admin/Categories"
import AdminAnalytics from "@/pages/admin/Analytics"
import AdminSettings from "@/pages/admin/Settings"

function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-2">
      <h1 className="text-2xl font-bold">Page not found</h1>
      <Link to="/" className="text-primary hover:underline">
        Go home
      </Link>
    </div>
  )
}

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public */}
      {/* <Route path="/" element={<JobsPage />} /> */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/verify-email" element={<VerifyEmail />} />

   <Route element={<RoleBasedRoute allowedRoles={["admin"]} />}>
  <Route element={<DashboardLayout navItems={adminNav} />}>
    <Route path="/admin/dashboard" element={<AdminDashboard />} />
    <Route path="/admin/users" element={<AdminUsers />} />
    <Route path="/admin/employers" element={<AdminEmployers />} />
    <Route path="/admin/jobs" element={<AdminJobs />} />
    <Route path="/admin/applications" element={<AdminApplications />} />
    <Route path="/admin/categories" element={<AdminCategories />} />
    <Route path="/admin/analytics" element={<AdminAnalytics />} />
    <Route path="/admin/settings" element={<AdminSettings />} />
  </Route>
</Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}