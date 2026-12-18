import { useState } from "react"
import { type Employer, type EmployerStatus } from "@/components/admin/EmployerTable"
import PageHeader from "@/components/common/PageHeader"
import { Button } from "@/components/ui/button"

const filters = ["all", "pending", "approved", "rejected"] as const
type Filter = (typeof filters)[number]

const statusStyles: Record<string, string> = {
  pending: "bg-amber-100 text-amber-800",
  approved: "bg-primary/10 text-primary",
  rejected: "bg-destructive/10 text-destructive",
}

// Sample data: replace with an API call when the backend exists
const initialEmployers: Employer[] = [
  { id: "1", companyName: "Acme Kenya Ltd", contactName: "Grace Muthoni", email: "hr@acme.example.com", industry: "Manufacturing", status: "pending", registeredAt: "2026-12-01" },
  { id: "2", companyName: "Coast Logistics", contactName: "Ali Said", email: "jobs@coast.example.com", industry: "Transport", status: "approved", registeredAt: "2026-11-18" },
  { id: "3", companyName: "Lakeside Tech", contactName: "Kevin Ochieng", email: "careers@lakeside.example.com", industry: "Technology", status: "pending", registeredAt: "2026-12-10" },
]

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })

function StatusBadge({ status }: { status: EmployerStatus }) {
  return (
    <span className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${statusStyles[status]}`}>
      {status}
    </span>
  )
}

export default function Employers() {
  const [employers, setEmployers] = useState(initialEmployers)
  const [filter, setFilter] = useState<Filter>("all")
  const [selectedId, setSelectedId] = useState<string | null>(null)

  function setStatus(id: string, status: EmployerStatus) {
    setEmployers((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)))
  }

  const count = (f: Filter) =>
    f === "all" ? employers.length : employers.filter((e) => e.status === f).length
  const visible =
    filter === "all" ? employers : employers.filter((e) => e.status === filter)
  const selected = employers.find((e) => e.id === selectedId)

  return (
    <div className="space-y-6">
      <PageHeader title="Employers" description="Review companies before they can hire." />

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
            {f} ({count(f)})
          </button>
        ))}
      </div>

      <div className={`grid items-start gap-6 ${selected ? "lg:grid-cols-[1fr_320px]" : ""}`}>
        <ul className="divide-y overflow-hidden rounded-xl border bg-card">
          {visible.length === 0 && (
            <li className="p-10 text-center text-sm text-muted-foreground">
              No {filter === "all" ? "" : filter} employers yet.
            </li>
          )}
          {visible.map((employer) => (
            <li key={employer.id}>
              <button
                type="button"
                onClick={() => setSelectedId(employer.id)}
                aria-pressed={selectedId === employer.id}
                className={`flex w-full flex-wrap items-center gap-4 px-5 py-4 text-left hover:bg-muted/50 ${
                  selectedId === employer.id ? "bg-muted" : ""
                }`}
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 font-semibold text-primary">
                  {employer.companyName[0]}
                </span>
                <span className="min-w-40 flex-1">
                  <span className="block text-sm font-semibold">{employer.companyName}</span>
                  <span className="block text-xs text-muted-foreground">
                    {employer.industry}, registered {formatDate(employer.registeredAt)}
                  </span>
                </span>
                <StatusBadge status={employer.status} />
              </button>
            </li>
          ))}
        </ul>

        {selected && (
          <aside className="space-y-4 rounded-xl border bg-card p-5 text-sm">
            <div className="space-y-2">
              <h2 className="text-lg font-semibold">{selected.companyName}</h2>
              <StatusBadge status={selected.status} />
            </div>

            <dl className="space-y-3">
              {[
                ["Contact", selected.contactName],
                ["Email", selected.email],
                ["Industry", selected.industry],
                ["Registered", formatDate(selected.registeredAt)],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-xs text-muted-foreground">{label}</dt>
                  <dd className="break-words font-medium">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-wrap gap-2 border-t pt-4">
              {selected.status !== "approved" && (
                <Button onClick={() => setStatus(selected.id, "approved")}>Approve</Button>
              )}
              {selected.status !== "rejected" && (
                <Button variant="destructive" onClick={() => setStatus(selected.id, "rejected")}>
                  Reject
                </Button>
              )}
              <Button variant="outline" onClick={() => setSelectedId(null)}>
                Close
              </Button>
            </div>
          </aside>
        )}
      </div>
    </div>
  )
}