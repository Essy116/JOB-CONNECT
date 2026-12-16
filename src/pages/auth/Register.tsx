import { useState } from "react"
import { Link } from "react-router-dom"
import { Briefcase, Building2, Loader2, Mail, User } from "lucide-react"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { PasswordInput } from "@/components/PasswordInput"
import RoleSelector, { type Role } from "@/components/RoleSelector"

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

type Field = "fullName" | "email" | "companyName" | "password" | "confirmPassword"
type FormErrors = Partial<Record<Field, string>>

const RegisterForm = ({ onSubmit }: RegisterFormProps) => {
  const [role, setRole] = useState<Role>("job-seeker")
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [companyName, setCompanyName] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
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
    <div className="flex min-h-screen items-center justify-center bg-muted/40 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-2 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Briefcase className="h-6 w-6" />
          </div>
          <CardTitle className="text-2xl">Create your account</CardTitle>
          <CardDescription>Join JobConnect in a minute</CardDescription>
        </CardHeader>

        <form onSubmit={handleSubmit} noValidate>
          <CardContent className="space-y-4">
            {serverError && (
              <div className="rounded-md border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive">
                {serverError}
              </div>
            )}

            <RoleSelector value={role} onChange={setRole} />

            <div className="space-y-2">
              <Label htmlFor="fullName">Full name</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="fullName"
                  placeholder="Jane Wanjiku"
                  className="pl-9"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value)
                    clearError("fullName")
                  }}
                  autoComplete="name"
                  aria-invalid={!!errors.fullName}
                />
              </div>
              {errors.fullName && (
                <p className="text-sm text-destructive">{errors.fullName}</p>
              )}
            </div>

            {role === "employer" && (
              <div className="space-y-2">
                <Label htmlFor="companyName">Company name</Label>
                <div className="relative">
                  <Building2 className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="companyName"
                    placeholder="Acme Kenya Ltd"
                    className="pl-9"
                    value={companyName}
                    onChange={(e) => {
                      setCompanyName(e.target.value)
                      clearError("companyName")
                    }}
                    autoComplete="organization"
                    aria-invalid={!!errors.companyName}
                  />
                </div>
                {errors.companyName && (
                  <p className="text-sm text-destructive">{errors.companyName}</p>
                )}
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  className="pl-9"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    clearError("email")
                  }}
                  autoComplete="email"
                  aria-invalid={!!errors.email