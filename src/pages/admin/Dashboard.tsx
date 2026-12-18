import { Link } from "react-router-dom"
import { BarChart3, Briefcase, ChevronRight, FileText, Tags, Users } from "lucide-react"
import PageHeader from "@/components/common/PageHeader"
import { buttonVariants } from "@/components/ui/button"

// Sample data: replace with an API call when the backend exists
const totals = {
  totalUsers: 128,
  totalJobSeekers: 104,
  totalEmployers: 24,
  totalJobs: 57,
  pendingApprovals: 2,
}

const actions = [
  { to: "/admin/users", icon: Users, title: "Users", text: "View and manage accounts" },
  { to: "/admin/jobs", icon: Briefcase, title: "Jobs", text: "Check posted openings" },
  { to: "/admin/applications", icon: FileText, title: "Applications", text: "See what job seekers have sent" },
  { to: "/admin/categories", icon: Tags, title: "Categories", text: "Organise job types" },
  { to: "/admin/analytics", icon: BarChart3, title: "Analytics", text: "Follow platform trends" },
]

export default function AdminDashboard() {
  const {
    totalUsers,
    totalJobSeekers: jobSeekers,
    totalEmployers: employers,
    totalJobs: jobs,
    pendingApprovals,
  } = totals
  const seekerShare = totalUsers ? Math.round((jobSeekers / totalUsers) * 100) : 0
  const jobsPerEmployer = employers ? (jobs / employers).toFixed(1) : "0"

  return (
    <div className="space-y-6">
      <PageHeader title="Admin dashboard" description="Overview of the platform." />

      {/* The one thing that needs action */}
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-primary p-6 text-primary-foreground">
        <div>
          <h2 className="text-xl font-semibold">
            {pendingApprovals === 0
              ? "No employers waiting for approval"
              : `${pendingApprovals} ${pendingApprovals === 1 ? "approval is" : "approvals are"} waiting for you`}
          </h2>
          <p className="text-sm opacity-80">
            Employers may be unable to hire until they are reviewed.
          </p>
        </div>
        <Link
          to="/admin/employers"
          className={buttonVariants({ variant: "secondary" })}
        >
          Review employers
        </Link>
      </section>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Who is on the platform */}
        <section className="rounded-xl border bg-card p-6 lg:col-span-2">
          <h2 className="font-semibold">Users</h2>
          <p className="mt-2 text-4xl font-bold tabular-nums">{totalUsers}</p>

          <div className="mt-4 flex h-3 overflow-hidden rounded-full bg-primary/25" aria-hidden="true">
            <div className="bg-primary" style={{ width: `${seekerShare}%` }} />
          </div>

          <dl className="mt-3 flex flex-wrap gap-8 text-sm">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-primary" />
              <dt className="text-muted-foreground">Job seekers</dt>
              <dd className="font-semibold tabular-nums">{jobSeekers} ({seekerShare}%)</dd>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-primary/25" />
              <dt className="text-muted-foreground">Employers</dt>
              <dd className="font-semibold tabular-nums">
                {employers} ({totalUsers ? 100 - seekerShare : 0}%)
              </dd>
            </div>
          </dl>
        </section>

        <section className="rounded-xl border bg-card p-6">
          <h2 className="font-semibold">Jobs posted</h2>
          <p className="mt-2 text-4xl font-bold tabular-nums">{jobs}</p>
          <p className="mt-4 text-sm text-muted-foreground">
            {jobsPerEmployer} jobs per employer on average
          </p>
        </section>
      </div>

      <section className="rounded-xl border bg-card">
        <h2 className="border-b px-6 py-4 font-semibold">Manage the platform</h2>
        <ul className="divide-y">
          {actions.map(({ to, icon: Icon, title, text }) => (
            <li key={to}>
              <Link
                to={to}
                className="flex items-center gap-4 px-6 py-3 hover:bg-muted focus-visible:bg-muted"
              >
                <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                <span className="w-32 text-sm font-medium">{title}</span>
                <span className="flex-1 text-sm text-muted-foreground">{text}</span>
                <ChevronRight className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}