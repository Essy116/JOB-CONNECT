import { Navigate, useLocation, useNavigate } from "react-router-dom"
import LoginForm from "@/components/LoginForm"
import { useAuth } from "@/hooks/useAuth"
import type { AuthUser, UserRole } from "@/types/auth"

const homeByRole: Record<UserRole, string> = {
  "job-seeker": "/",
  employer: "/employer",
  admin: "/admin",
}

// Demo accounts (frontend only, remove when the backend exists)
const demoUsers: Record<string, AuthUser> = {
  "seeker@test.com": { id: "1", fullName: "Jane Wanjiku", email: "seeker@test.com", role: "job-seeker" },
  "employer@test.com": { id: "2", fullName: "Acme Kenya Ltd", email: "employer@test.com", role: "employer" },
  "admin@test.com": { id: "3", fullName: "Site Admin", email: "admin@test.com", role: "admin" },
}
const DEMO_PASSWORD = "password123"

// Pretends to be the server
async function fakeLogin(email: string, password: string) {
  await new Promise((resolve) => setTimeout(resolve, 800))
  const user = demoUsers[email.toLowerCase()]
  if (!user || password !== DEMO_PASSWORD) {
    throw new Error("Invalid email or password")
  }
  return { token: "fake-jwt-token", user }
}

export default function Login() {
  const { login, isAuthenticated, user } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as { from?: string } | null)?.from

  if (isAuthenticated && user) {
    return <Navigate to={homeByRole[user.role]} replace />
  }

  async function handleLogin(credentials: { email: string; password: string }) {
    const data = await fakeLogin(credentials.email, credentials.password)
    login(data.token, data.user)
    navigate(from ?? homeByRole[data.user.role], { replace: true })
  }

  return <LoginForm onSubmit={handleLogin} />
}