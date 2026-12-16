import { Routes, Route, Link } from "react-router-dom"
import ProtectedRoute from "./ProtectedRoute"
import RoleBasedRoute from "./RoleBasedRoute"

// import JobsPage from "@/pages/JobsPage"
import Login from "@/pages/Login"
import Register from "@/pages/Register"
import ForgotPassword from "@/pages/ForgotPassword"
import ResetPassword from "@/pages/ResetPassword"
import VerifyEmail from "@/pages/VerifyEmail"

// import JobSeekerDashboard from "@/pages/JobSeekerDashboard"
// import EmployerDashboard from "@/pages/EmployerDashboard"
// import AdminDashboard from "@/pages/AdminDashboard"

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

      {/* Must be logged in */}
      <Route element={<ProtectedRoute />}>
        {/* Job seeker only */}
        {/* <Route element={<RoleBasedRoute allowedRoles={["job-seeker"]} />}>
          <Route path="/dashboard" element={<JobSeekerDashboard />} />
        </Route> */}

        {/* Employer only */}
        {/* <Route element={<RoleBasedRoute allowedRoles={["employer"]} />}>
          <Route path="/employer" element={<EmployerDashboard />} />
        </Route> */}

        {/* Admin only */}
        {/* <Route element={<RoleBasedRoute allowedRoles={["admin"]} />}>
          <Route path="/admin" element={<AdminDashboard />} />
        </Route> */}
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}