import type { ReactNode } from "react"

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1.1fr_1fr]">
      {/* Brand panel (hidden on small screens) */}
      <aside className="hidden flex-col justify-between bg-primary p-10 text-primary-foreground lg:flex">
        <span className="text-lg font-bold">JobConnect</span>

        <div className="max-w-md space-y-4">
          <h1 className="text-4xl font-bold leading-tight">
            Your next job, or your next hire.
          </h1>
          <p className="text-sm text-primary-foreground/80">
            Job seekers track applications. Employers manage openings and
            candidates.
          </p>
        </div>

        <div className="flex items-center" aria-hidden="true">
          <span className="h-12 w-12 rounded-full bg-amber-400" />
          <span className="h-0.5 w-16 bg-amber-400" />
          <span className="h-12 w-12 rounded-full border-2 border-amber-400" />
        </div>
      </aside>

      {/* Form side */}
      <main className="flex items-center justify-center bg-background p-6">
        <div className="w-full max-w-sm">{children}</div>
      </main>
    </div>
  )
}