import { useEffect, useRef, useState } from "react"
import { Link, useSearchParams } from "react-router-dom"
import {
  Briefcase,
  CheckCircle2,
  Loader2,
  MailWarning,
  XCircle,
} from "lucide-react"
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"

type Status = "verifying" | "success" | "error" | "missing"

// Pretends to be the server. Replace with api.post("/auth/verify-email", { token })
async function verifyEmail(token: string) {
  await new Promise((resolve) => setTimeout(resolve, 1200))
  if (token === "expired") throw new Error("Token expired")
}

// Replace with api.post("/auth/resend-verification", { email })
async function resendVerification(email: string) {
  console.log("Resending verification to", email)
  await new Promise((resolve) => setTimeout(resolve, 800))
}

export default function VerifyEmail() {
  const [params] = useSearchParams()
  const token = params.get("token")
  const email = params.get("email") // optional, used for "resend"

  const [status, setStatus] = useState<Status>(token ? "verifying" : "missing")
  const [resending, setResending] = useState(false)
  const [resent, setResent] = useState(false)

  // StrictMode runs effects twice in development. Verification tokens are
  // single-use, so without this guard the second call would fail.
  const hasRun = useRef(false)

  useEffect(() => {
    if (!token || hasRun.current) return
    hasRun.current = true

    verifyEmail(token)
      .then(() => setStatus("success"))
      .catch(() => setStatus("error"))
  }, [token])

  async function handleResend() {
    if (!email) return
    setResending(true)
    try {
      await resendVerification(email)
      setResent(true)
    } finally {
      setResending(false)
    }
  }

  const content = {
    verifying: {
      icon: <Loader2 className="h-6 w-6 animate-spin" />,
      title: "Verifying your email...",
      description: "Please wait a moment.",
    },
    success: {
      icon: <CheckCircle2 className="h-6 w-6" />,
      title: "Email verified",
      description: "Your account is ready. You can now sign in.",
    },
    error: {
      icon: <XCircle className="h-6 w-6" />,
      title: "Verification failed",
      description: "This link is invalid or has expired.",
    },
    missing: {
      icon: <MailWarning className="h-6 w-6" />,
      title: "Check your email",
      description:
        "Open the verification link we sent you. If you can't find it, check your spam folder.",
    },
  }[status]

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/40 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-2 text-center">
          <div
            className={
              "mx-auto flex h-12 w-12 items-center justify-center rounded-full " +
              (status === "error"
                ? "bg-destructive text-white"
                : "bg-primary text-primary-foreground")
            }
          >
            {content.icon}
          </div>
          <CardTitle className="text-2xl">{content.title}</CardTitle>
          <CardDescription>{content.description}</CardDescription>
        </CardHeader>

        {status === "success" && (
          <CardFooter>
            <Button asChild className="w-full">
              <Link to="/login">Continue to sign in</Link>
            </Button>
          </CardFooter>
        )}

        {(status === "error" || status === "missing") && (
          <CardFooter className="flex flex-col gap-3">
            {email && (
              <Button
                variant="outline"
                className="w-full"
                onClick={handleResend}
                disabled={resending || resent}
              >
                {resending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : resent ? (
                  "Verification email sent"
                ) : (
                  "Resend verification email"
                )}
              </Button>
            )}
            <Link to="/login" className="text-sm text-primary hover:underline">
              Back to sign in
            </Link>
          </CardFooter>
        )}

        {status === "verifying" && (
          <CardFooter className="justify-center">
            <Briefcase className="h-4 w-4 text-muted-foreground" />
          </CardFooter>
        )}
      </Card>
    </div>
  )
}