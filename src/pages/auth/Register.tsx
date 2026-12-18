import { Navigate, useNavigate } from "react-router-dom"
import RegisterForm, { type RegisterData } from "@/components/auth/RegisterForm"
import { useAuth } from "@/hooks/useAuth"

type AuthUser = NonNullable<ReturnType<typeof useAuth>["user"]>
type UserRole = AuthUser["role"]

const homeByRole: Record<UserRole, string> = {
  "job-seeker": "/job-seeker/dashboard",
  employer: "/employer/dashboard",
  admin: "/admin/dashboard",
}

const takenEmails = ["seeker@test.com", "employer@test.com", "admin@test.com"]

// Pretends to be the server (frontend only)
async function fakeRegister(data: RegisterData) {
  await new Promise((resolve) => setTimeout(resolve, 800))

  if (takenEmails.includes(data.email.toLowerCase())) {
    throw new Error("An account with this email already exists.")
  }

  const user: AuthUser = {
    id: crypto.randomUUID(),
    fullName:
      data.role === "employer" ? data.companyName ?? data.fullName : data.fullName,
    email: data.email,
    role: data.role,
  }
  return { token: "fake-jwt-token", user }
}

export default function Register() {
  const { login, isAuthenticated, user } = useAuth()
  const navigate = useNavigate()

  if (isAuthenticated && user) {
    return <Navigate to={homeByRole[user.role]} replace />
  }

  async function handleRegister(data: RegisterData) {
    const result = await fakeRegister(data)
    login(result.token, result.user)
    navigate(homeByRole[result.user.role], { replace: true })
  }

  return <RegisterForm onSubmit={handleRegister} />
}