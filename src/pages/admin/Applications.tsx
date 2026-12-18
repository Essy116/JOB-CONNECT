import { useState } from "react"
import PageHeader from "@/components/common/PageHeader"
import StatusBadge from "@/components/common/StatusBadge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

type Status = "Pending" | "Under review" | "Shortlisted" | "Rejected"

const filters = ["All", "Pending", "Under review", "Shortlisted", "Rejected"] as const
type Filter = (typeof filters)[number]

// Sample data: replace with an API call when the backend exists
const applications: {
  id: number
  applicant: string
  job: string
  company: string
  status: Status
}[] = [
  { id: 1, applicant: "Jane Wanjiku", job: "Frontend Developer", company: "Lakeside Tech", status: "Under review" },
  { id: 2, applicant: "Brian Otieno", job: "Accountant", company: "Acme Kenya Ltd", status: "Shortlisted" },
  { id: 3, applicant: "Jane Wanjiku", job: "Dispatch Officer", company: "Coast Logistics", status: "Pending" },
  { id: 4, applicant: "Amina Hassan", job: "Accountant", company: "Acme Kenya Ltd", status: "Rejected" },
]

const initials = (name: string) =>
  name.split(" ").map((part) => part[0]).slice(0, 2).join("")

export default function Applications() {
  const [search, setSearch] = useState("")
  const [status, setStatus] = useState<Filter>("All")

  const query = search.trim().toLowerCase()
  const matches = applications.filter((a) =>
    `${a.applicant} ${a.job} ${a.company}`.toLowerCase().includes(query)
  )
  const visible = matches.filter((a) => status === "All" || a.status === status)

  function clearFilters() {
    setSearch("")
    setStatus("All")
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Applications" description="All applications on the platform." />

      <div className="overflow-hidden rounded-xl border bg-card">
        <div className="flex flex-wrap gap-x-6 border-b px-6">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setStatus(f)}
              aria-pressed={status === f}
              className={`border-b-2 py-3 text-sm font-medium ${
                status === f
                  ? "border-primary text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              {f} ({matches.filter((a) => f === "All" || a.status === f).length})
            </button>
          ))}
        </div>

        <div className="border-b p-4">
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search applicant, job or company"
            aria-label="Search applications"
          />
        </div>

        {visible.length === 0 ? (
          <div className="space-y-3 p-10 text-center">
            <p className="text-sm text-muted-foreground">No applications match.</p>
            <Button variant="outline" onClick={clearFilters}>Clear filters</Button>
          </div>
        ) : (
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead className="px-6">Applicant</TableHead>
                <TableHead>Applied for</TableHead>
                <TableHead className="px-6 text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {visible.map((a) => (
                <TableRow key={a.id}>
                  <TableCell className="px-6 py-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                        {initials(a.applicant)}
                      </span>
                      <span className="font-medium">{a.applicant}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <p className="font-medium">{a.job}</p>
                    <p className="text-xs text-muted-foreground">{a.company}</p>
                  </TableCell>
                  <TableCell className="px-6 text-right">
                    <StatusBadge status={a.status} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  )
}