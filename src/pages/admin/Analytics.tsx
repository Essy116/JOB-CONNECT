import AnalyticsChart from "@/components/admin/AnalyticsChart"
import PageHeader from "@/components/common/PageHeader"

// Sample data: replace with an API call when the backend exists
const data = [
  { month: "Sep", users: 40, jobs: 12, applications: 64 },
  { month: "Oct", users: 55, jobs: 18, applications: 88 },
  { month: "Nov", users: 72, jobs: 24, applications: 110 },
  { month: "Dec", users: 61, jobs: 17, applications: 80 },
]

export default function Analytics() {
  return (
    <div className="space-y-6">
      <PageHeader title="Analytics" description="Platform activity over time." />
      <AnalyticsChart data={data} />
    </div>
  )
}
