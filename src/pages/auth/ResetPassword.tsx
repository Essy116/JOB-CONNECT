import { useState } from "react"
import { Link, useNavigate, useSearchParams } from "react-router-dom"
import { Loader2 } from "lucide-react"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import AuthLayout from "@/components/layout/AuthLayout"
import { PasswordInput } from "@/components/auth/PasswordInput"

// Pretends to be the server (frontend only)
async function resetPassword(token: string, password: string) {
  console.log("Resetting with token", token, password.length)
  await new Promise((resolve) => setTimeout(resolve, 800))
}

export default function ResetPassword() {
  const [params] = useSearchParams()
  const token = params.get("token")
  const navigate = useNavigate()

  const [password, setPassword] = useState("")
  const [confirm, setConfirm] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError("")

    if (!token) return
    if (password.length < 8) return setError("Password must be at least 8 characters.")
    if (!/\d/.test(password)) return setError("Password must contain at least one number.")
    if (password !== confirm) return setError("Passwords do not match.")

    setLoading(true)
    try {
      await resetPassword(token, password)
      navigate("/login", { replace: true })
    } catch {
      setError("This link is invalid or has expired. Request a new one.")
    } finally {
      setLoading(false)
    }
  }

  if (!token) {
    return (
      <AuthLayout>
        <div className="space-y-1">
          <h2 className="text-2xl font-bold">Link not valid</h2>
          <p className="text-sm text-muted-foreground">
            This reset link is missing or has expired.
          </p>
        </div>
        <p className="mt-6 text-center text-xs">
          <Link to="/forgot-password" className="font-medium text-primary underline">
            Request a new link
          </Link>
        </p>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout>
      <div className="space-y-1">
        <h2 className="text-2xl font-bold">Choose a new password</h2>
        <p className="text-sm text-muted-foreground">Use at least 8 characters.</p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        {error && (
          <div
            role="alert"
            className="rounded-md bg-destructive/10 p-3 text-sm text-destructive"
          >
            {error}
          </div>
        )}

        <div className="space-y-2">
          <Label htmlFor="password">New password</Label>
          <PasswordInput
            id="password"
            placeholder="New password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value)
              setError("")
            }}
            autoComplete="new-password"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="confirm">Confirm new password</Label>
          <PasswordInput
            id="confirm"
            placeholder="Type it again"
            value={confirm}
            onChange={(e) => {
              setConfirm(e.target.value)
              setError("")
            }}
            autoComplete="new-password"
          />
        </div>

        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Saving...
            </>
          ) : (
            "Save new password"
          )}
        </Button>

        <p className="text-center text-xs">
          <Link to="/login" className="font-medium text-primary underline">
            Back to sign in
          </Link>
        </p>
      </form>
    </AuthLayout>
  )
}