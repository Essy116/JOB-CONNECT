import { Users, UserSearch, BriefcaseBusiness, Building2, Clock } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export interface AdminStatsData {
  totalUsers: number
  totalJobSeekers: number
  totalEmployers: number
  totalJobs: number
  pendingApprovals: number
}

export default function AdminStats({
  totalUsers,
  totalJobSeekers,
  totalEmployers,
  totalJobs,
  pendingApprovals,
}: AdminStatsData) {
  const stats = [
    { title: "Total Users", value: totalUsers, icon: Users, description: "Registered platform users" },
    { title: "Job Seekers", value: totalJobSeekers, icon: UserSearch, description: "Registered job seekers" },
    { title: "Employers", value: totalEmployers, icon: Building2, description: "Registered employers" },
    { title: "Jobs Posted", value: totalJobs, icon: BriefcaseBusiness, description: "Total jobs on the platform" },
    {
      title: "Pending Approvals",
      value: pendingApprovals,
      icon: Clock,
      description: "Awaiting administrator review",
      highlight: pendingApprovals > 0,
    },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <Card key={stat.title} className={stat.highlight ? "border-amber-500/60" : ""}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <Icon className="h-5 w-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">{stat.description}</p>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}