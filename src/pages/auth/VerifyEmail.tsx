import { useEffect, useRef, useState } from "react"
import { Link, useSearchParams } from "react-router-dom"
import { CheckCircle2, Loader2, Mail, XCircle } from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import AuthLayout from "@/components/layout/AuthLayout"

type Status = "pending" | "verifying" | "success" | "error"

const RESEND_COOLDOWN = 30 // seconds

// Pretends to be the server (frontend only)
async function verifyEmail(token: string) {
  await new Promise((resolve) => setTimeout(resolve, 1200))
  if (token === "expired") throw new Error("Token expired")
}

async function resendVerification(email: string) {
  console.log("Resending verification to", email)
  await new Promise((resolve) => setTimeout(resolve, 800))
}

export default function VerifyEmail() {
  const [params] = useSearchParams()
  const token = params.get("token")
  const email = params.get("email")

  // With a token: we're verifying it. Without: we're waiting for the user to check their inbox.
  const [status, setStatus] = useState<Status>(token ? "verifying" : "pending")
  const [resending, setResending] = useState(false)
  const [cooldown, setCooldown] = useState(0)

  // StrictMode runs effects twice in development, and verification tokens are
  // single-use, so without this guard the second call would fail.
  const hasRun = useRef(false)

  useEffect(() => {
    if (!token || hasRun.current) return
    hasRun.current = true

    verifyEmail(token)
      .then(() => setStatus("success"))
      .catch(() => setStatus("error"))
  }, [token])

  // Count the resend cooldown down once per second
  useEffect(() => {
    if (cooldown <= 0) return
    const id = setTimeout(() => setCooldown((c) => c - 1), 1000)
    return () => clearTimeout(id)
  }, [cooldown])

  async function handleResend() {
    if (!email) return
    setResending(true)
    try {
      await resendVerification(email)
      setCooldown(RESEND_COOLDOWN)
    } finally {
      setResending(false)
    }
  }

  if (status === "verifying") {
    return (
      <AuthLayout>
        <Loader2 className="mb-4 h-8 w-8 animate-spin text-primary" />
        <h2 className="text-2xl font-bold">Verifying your email...</h2>
        <p className="mt-1 text-sm text-muted-foreground">Please wait a moment.</p>
      </AuthLayout>
    )
  }

  if (status === "success") {
    return (
      <AuthLayout>
        <CheckCircle2 className="mb-4 h-8 w-8 text-primary" />
        <h2 className="text-2xl font-bold">Email verified</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Your account is ready. You can now sign in.
        </p>
        <Link to="/login" className={buttonVariants({ className: "mt-6 w-full" })}>
          Continue to sign in
        </Link>
      </AuthLayout>
    )
  }

  if (status === "error") {
    return (
      <AuthLayout>
        <XCircle className="mb-4 h-8 w-8 text-destructive" />
        <h2 className="text-2xl font-bold">Verification failed</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          This link is invalid or has expired.
        </p>
        <Button
          className="mt-6 w-full"
          onClick={handleResend}
          disabled={!email || resending || cooldown > 0}
        >
          {resending
            ? "Sending..."
            : cooldown > 0
              ? `Email sent. Resend in ${cooldown}s`
              : "Resend email"}
        </Button>
        <p className="mt-4 text-center text-xs">
          <Link to="/login" className="font-medium text-primary underline">
            Back to sign in
          </Link>
        </p>
      </AuthLayout>
    )
  }

  // status === "pending": waiting for the user to open the link
  return (
    <AuthLayout>
      <Mail className="mb-4 h-8 w-8 text-primary" aria-hidden="true" />
      <h2 className="text-2xl font-bold">Verify your email</h2>

      <p className="mt-2 text-sm text-muted-foreground">
        We sent a verification link to{" "}
        <span className="font-semibold text-foreground">{email ?? "your email"}</span>. Open it
        to activate your account.
      </p>
      <p className="mt-4 text-xs text-muted-foreground">
        Can't find it? Check your spam folder or send it again.
      </p>

      <Button
        className="mt-4 w-full"
        onClick={handleResend}
        disabled={!email || resending || cooldown > 0}
      >
        {resending ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Sending...
          </>
        ) : cooldown > 0 ? (
          `Email sent. Resend in ${cooldown}s`
        ) : (
          "Resend email"
        )}
      </Button>

      <div className="mt-4 flex items-center justify-between text-xs">
        <Link to="/register" className="font-medium text-primary underline">
          Change email address
        </Link>
        <Link to="/login" className="font-medium text-primary underline">
          Back to sign in
        </Link>
      </div>
    </AuthLayout>
  )
}