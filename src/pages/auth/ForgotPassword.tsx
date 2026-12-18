import { useState } from "react"
import { Link } from "react-router-dom"
import { Loader2, Mail } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button, buttonVariants } from "@/components/ui/button"
import AuthLayout from "@/components/layout/AuthLayout"

// Pretends to be the server (frontend only)
async function requestPasswordReset(email: string) {
  console.log("Sending reset link to", email)
  await new Promise((resolve) => setTimeout(resolve, 800))
}

export default function ForgotPassword() {
  const [email, setEmail] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError("")

    if (!/^\S+@\S+\.\S+$/.test(email.trim()))
      return setError("Enter a valid email address.")

    setLoading(true)
    try {
      await requestPasswordReset(email.trim())
      setSent(true)
    } catch {
      setError("Could not send the reset link. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  if (sent) {
    return (
      <AuthLayout>
        <Mail className="mb-4 h-8 w-8 text-primary" aria-hidden="true" />
        <h2 className="text-2xl font-bold">Check your email</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          If an account exists for{" "}
          <span className="font-semibold text-foreground">{email.trim()}</span>,
          we sent it a password reset link.
        </p>
        <Link to="/login" className={buttonVariants({ className: "mt-6 w-full" })}>
          Back to sign in
        </Link>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout>
      <div className="space-y-1">
        <h2 className="text-2xl font-bold">Forgot your password?</h2>
        <p className="text-sm text-muted-foreground">
          Enter your email and we'll send you a reset link.
        </p>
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
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="name@example.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
              setError("")
            }}
            autoComplete="email"
          />
        </div>

        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Sending...
            </>
          ) : (
            "Send reset link"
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
