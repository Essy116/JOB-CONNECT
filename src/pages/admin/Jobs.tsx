import { useState } from "react"
import { type ModeratedJob, type ModerationStatus } from "@/components/admin/JobModerationTable"
import PageHeader from "@/components/common/PageHeader"
import SearchBar from "@/components/common/SearchBar"
import { Button } from "@/components/ui/button"

const filters = ["all", "pending", "approved", "rejected", "closed"] as const
type Filter = (typeof filters)[number]

const statusStyles: Record<string, string> = {
  pending: "bg-amber-100 text-amber-800",
  approved: "bg-primary/10 text-primary",
  rejected: "bg-destructive/10 text-destructive",
  closed: "bg-muted text-muted-foreground",
}

// Sample data: replace with an API call when the backend exists
const sampleJobs: ModeratedJob[] = [
  { id: "1", title: "Frontend Developer", companyName: "Lakeside Tech", location: "Kisumu", jobType: "Full-time", status: "pending", postedAt: "2026-12-12" },
  { id: "2", title: "Accountant", companyName: "Acme Kenya Ltd", location: "Nairobi", jobType: "Full-time", status: "approved", postedAt: "2026-12-05" },
  { id: "3", title: "Dispatch Officer", companyName: "Coast Logistics", location: "Mombasa", jobType: "Contract", status: "pending", postedAt: "2026-12-14" },
]

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })

function StatusBadge({ status }: { status: ModerationStatus }) {
  return (
    <span className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${statusStyles[status]}`}>
      {status}
    </span>
  )
}

export default function Jobs() {
  const [jobs, setJobs] = useState(sampleJobs)
  const [filter, setFilter] = useState<Filter>("all")
  const [query, setQuery] = useState("")
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const selected = jobs.find((job) => job.id === selectedId)

  function setStatus(id: string, status: ModerationStatus) {
    setJobs((prev) => prev.map((job) => (job.id === id ? { ...job, status } : job)))
  }

  const search = query.trim().toLowerCase()
  const matches = jobs.filter((job) =>
    `${job.title} ${job.companyName} ${job.location}`.toLowerCase().includes(search)
  )
  const visible = matches.filter((job) => filter === "all" || job.status === filter)

  return (
    <div className="space-y-6">
      <PageHeader title="Jobs" description="Review openings posted by employers." />

      <div className="flex flex-wrap gap-6 border-b">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className={`border-b-2 pb-3 text-sm font-medium capitalize ${
              filter === f
                ? "border-primary text-foreground"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            {f} ({matches.filter((job) => f === "all" || job.status === f).length})
          </button>
        ))}
      </div>

      <SearchBar value={query} onChange={setQuery} placeholder="Search by title, company or location" />

      <div className={`grid items-start gap-6 ${selected ? "lg:grid-cols-[1fr_320px]" : ""}`}>
        <ul className="divide-y overflow-hidden rounded-xl border bg-card">
          {visible.length === 0 && (
            <li className="p-10 text-center text-sm text-muted-foreground">
              No jobs match this view.
            </li>
          )}
          {visible.map((job) => (
            <li key={job.id}>
              <button
                type="button"
                onClick={() => setSelectedId(job.id)}
                aria-pressed={selectedId === job.id}
                className={`flex w-full flex-wrap items-center gap-4 px-5 py-4 text-left hover:bg-muted/50 ${
                  selectedId === job.id ? "bg-muted" : ""
                }`}
              >
                <span className="min-w-48 flex-1">
                  <span className="block text-sm font-semibold">{job.title}</span>
                  <span className="block text-xs text-muted-foreground">
                    {job.companyName}, {job.location}
                  </span>
                </span>
                <span className="text-xs text-muted-foreground">
                  {job.jobType}, posted {formatDate(job.postedAt)}
                </span>
                <StatusBadge status={job.status} />
              </button>
            </li>
          ))}
        </ul>

        {selected && (
          <aside className="space-y-4 rounded-xl border bg-card p-5 text-sm">
            <div className="space-y-2">
              <h2 className="text-lg font-semibold">{selected.title}</h2>
              <StatusBadge status={selected.status} />
            </div>

            <dl className="space-y-3">
              {[
                ["Company", selected.companyName],
                ["Location", selected.location],
                ["Job type", selected.jobType],
                ["Posted", formatDate(selected.postedAt)],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-xs text-muted-foreground">{label}</dt>
                  <dd className="font-medium">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-wrap gap-2 border-t pt-4">
              {(selected.status === "pending" || selected.status === "rejected") && (
                <Button onClick={() => setStatus(selected.id, "approved")}>Approve</Button>
              )}
              {selected.status === "pending" && (
                <Button variant="destructive" onClick={() => setStatus(selected.id, "rejected")}>
                  Reject
                </Button>
              )}
              {selected.status === "approved" && (
                <Button variant="destructive" onClick={() => setStatus(selected.id, "closed")}>
                  Close job
                </Button>
              )}
              <Button variant="outline" onClick={() => setSelectedId(null)}>
                Hide details
              </Button>
            </div>
          </aside>
        )}
      </div>
    </div>
  )
}