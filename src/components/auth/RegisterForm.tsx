import { useState } from "react"
import { Link } from "react-router-dom"
import { Loader2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import AuthLayout from "@/components/layout/AuthLayout"
import { PasswordInput } from "./PasswordInput"
import RoleSelector, { type Role } from "./RoleSelector"

export interface RegisterData {
  role: Role
  fullName: string
  email: string
  companyName?: string
  password: string
}

interface RegisterFormProps {
  onSubmit: (data: RegisterData) => Promise<void>
}

type Field =
  | "fullName"
  | "email"
  | "companyName"
  | "password"
  | "confirmPassword"
  | "terms"
type FormErrors = Partial<Record<Field, string>>

function FieldError({ message }: { message?: string }) {
  if (!message) return null
  return <p className="text-xs text-destructive">{message}</p>
}

const RegisterForm = ({ onSubmit }: RegisterFormProps) => {
  const [role, setRole] = useState<Role>("job-seeker")
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [companyName, setCompanyName] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [agreed, setAgreed] = useState(false)
  const [errors, setErrors] = useState<FormErrors>({})
  const [serverError, setServerError] = useState("")
  const [loading, setLoading] = useState(false)

  // Clear one field's error as soon as the user edits it
  function clearError(field: Field) {
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  function validate(): FormErrors {
    const next: FormErrors = {}

    if (!fullName.trim()) next.fullName = "Full name is required."

    if (!email.trim()) next.email = "Email is required."
    else if (!/^\S+@\S+\.\S+$/.test(email.trim()))
      next.email = "Enter a valid email address."

    if (role === "employer" && !companyName.trim())
      next.companyName = "Company name is required."

    if (!password) next.password = "Password is required."
    else if (password.length < 8)
      next.password = "Password must be at least 8 characters."
    else if (!/\d/.test(password))
      next.password = "Password must contain at least one number."

    if (confirmPassword !== password)
      next.confirmPassword = "Passwords do not match."

    if (!agreed) next.terms = "You must agree to continue."

    return next
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setServerError("")

    const validationErrors = validate()
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    setLoading(true)
    try {
      await onSubmit({
        role,
        fullName: fullName.trim(),
        email: email.trim(),
        companyName: role === "employer" ? companyName.trim() : undefined,
        password,
      })
    } catch (err) {
      setServerError(
        err instanceof Error && err.message
          ? err.message
          : "Could not create your account. Please try again."
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout>
      <div className="space-y-1">
        <h2 className="text-2xl font-bold">Create your account</h2>
        <p className="text-sm text-muted-foreground">
          Tell us how you'll use JobConnect.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        {serverError && (
          <div
            role="alert"
            className="rounded-md bg-destructive/10 p-3 text-sm text-destructive"
          >
            {serverError}
          </div>
        )}

        <RoleSelector value={role} onChange={setRole} />

        <div className="space-y-2">
          <Label htmlFor="fullName">Full name</Label>
          <Input
            id="fullName"
            placeholder="Your name"
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value)
              clearError("fullName")
            }}
            autoComplete="name"
            aria-invalid={!!errors.fullName}
          />
          <FieldError message={errors.fullName} />
        </div>

        {role === "employer" && (
          <div className="space-y-2">
            <Label htmlFor="companyName">Company name</Label>
            <Input
              id="companyName"
              placeholder="Acme Kenya Ltd"
              value={companyName}
              onChange={(e) => {
                setCompanyName(e.target.value)
                clearError("companyName")
              }}
              autoComplete="organization"
              aria-invalid={!!errors.companyName}
            />
            <FieldError message={errors.companyName} />
          </div>
        )}

        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="name@example.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
              clearError("email")
            }}
            autoComplete="email"
            aria-invalid={!!errors.email}
          />
          <FieldError message={errors.email} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <PasswordInput
            id="password"
            placeholder="At least 8 characters"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value)
              clearError("password")
            }}
            autoComplete="new-password"
            aria-invalid={!!errors.password}
          />
          <FieldError message={errors.password} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="confirmPassword">Confirm password</Label>
          <PasswordInput
            id="confirmPassword"
            placeholder="Type it again"
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value)
              clearError("confirmPassword")
            }}
            autoComplete="new-password"
            aria-invalid={!!errors.confirmPassword}
          />
          <FieldError message={errors.confirmPassword} />
        </div>

        <div className="space-y-1">
          <label className="flex items-start gap-2 text-xs text-muted-foreground">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => {
                setAgreed(e.target.checked)
                clearError("terms")
              }}
              className="mt-0.5 accent-primary"
            />
            <span>
              I agree to the{" "}
              <Link to="/terms" className="font-medium text-foreground underline">
                Terms
              </Link>{" "}
              and{" "}
              <Link to="/privacy" className="font-medium text-foreground underline">
                Privacy Policy
              </Link>
            </span>
          </label>
          <FieldError message={errors.terms} />
        </div>

        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Creating account...
            </>
          ) : (
            "Create account"
          )}
        </Button>

        <p className="text-center text-xs text-muted-foreground">
          Already have an account?{" "}
          <Link to="/login" className="font-medium text-primary hover:underline">
            Sign in
          </Link>
        </p>
      </form>
    </AuthLayout>
  )
}

export default RegisterForm