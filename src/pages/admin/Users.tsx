import { useState } from "react"
import { type AdminUser } from "@/components/admin/UserTable"
import PageHeader from "@/components/common/PageHeader"
import SearchBar from "@/components/common/SearchBar"
import { Button } from "@/components/ui/button"

// Sample data: replace with an API call when the backend exists
const sampleUsers: AdminUser[] = [
  { id: 1, name: "Jane Wanjiku", email: "jane@example.com", role: "job-seeker", status: "Active", joinedAt: "2026-10-04" },
  { id: 2, name: "Brian Otieno", email: "brian@example.com", role: "job-seeker", status: "Suspended", joinedAt: "2026-11-12" },
  { id: 3, name: "Amina Hassan", email: "amina@example.com", role: "employer", status: "Active", joinedAt: "2026-12-01" },
]

const roleLabels: Record<string, string> = {
  "job-seeker": "Job seeker",
  employer: "Employer",
  admin: "Admin",
}

const statusTabs = ["All", "Active", "Suspended"] as const

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })

const initials = (name: string) =>
  name.split(" ").map((part) => part[0]).slice(0, 2).join("")

export default function Users() {
  const [users, setUsers] = useState(sampleUsers)
  const [query, setQuery] = useState("")
  const [role, setRole] = useState<"all" | AdminUser["role"]>("all")
  const [status, setStatus] = useState<(typeof statusTabs)[number]>("All")

  const search = query.trim().toLowerCase()
  const matches = users.filter(
    (u) =>
      (role === "all" || u.role === role) &&
      `${u.name} ${u.email}`.toLowerCase().includes(search)
  )
  const filtered = matches.filter((u) => status === "All" || u.status === status)

  function toggleStatus(id: number) {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id ? { ...u, status: u.status === "Active" ? "Suspended" : "Active" } : u
      )
    )
  }

  function clearFilters() {
    setQuery("")
    setRole("all")
    setStatus("All")
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Users" description="Manage who can use JobConnect." />

      <div className="overflow-hidden rounded-xl border bg-card">
        {/* Status tabs with live counts */}
        <div className="flex gap-6 border-b px-6">
          {statusTabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setStatus(tab)}
              aria-pressed={status === tab}
              className={`border-b-2 py-3 text-sm font-medium ${
                status === tab
                  ? "border-primary text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab} ({matches.filter((u) => tab === "All" || u.status === tab).length})
            </button>
          ))}
        </div>

        <div className="grid gap-3 border-b p-4 sm:grid-cols-[1fr_auto]">
          <SearchBar value={query} onChange={setQuery} placeholder="Search by name or email" />
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as typeof role)}
            className="h-9 rounded-md border bg-background px-3 text-sm"
            aria-label="Filter by role"
          >
            <option value="all">All roles</option>
            <option value="job-seeker">Job seekers</option>
            <option value="employer">Employers</option>
            <option value="admin">Admins</option>
          </select>
        </div>

        {filtered.length === 0 ? (
          <div className="space-y-3 p-10 text-center">
            <p className="text-sm text-muted-foreground">No users match these filters.</p>
            <Button variant="outline" onClick={clearFilters}>Clear filters</Button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-muted/50 text-muted-foreground">
                <tr>
                  <th className="px-6 py-3 font-medium">Name</th>
                  <th className="px-3 py-3 font-medium">Role</th>
                  <th className="px-3 py-3 font-medium">Status</th>
                  <th className="px-3 py-3 font-medium">Joined</th>
                  <th className="px-6 py-3 text-right font-medium">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filtered.map((user) => {
                  const active = user.status === "Active"
                  return (
                    <tr key={user.id} className="hover:bg-muted/40">
                      <td className="px-6 py-3">
                        <div className="flex items-center gap-3">
                          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                            {initials(user.name)}
                          </span>
                          <div>
                            <p className="font-medium">{user.name}</p>
                            <p className="text-xs text-muted-foreground">{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-3">{roleLabels[user.role]}</td>
                      <td className="px-3 py-3">
                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                            active ? "bg-primary/10 text-primary" : "bg-destructive/10 text-destructive"
                          }`}
                        >
                          {user.status}
                        </span>
                      </td>
                      <td className="px-3 py-3 tabular-nums">{formatDate(user.joinedAt)}</td>
                      <td className="px-6 py-3 text-right">
                        <Button variant="outline" onClick={() => toggleStatus(user.id)}>
                          {active ? "Suspend" : "Reactivate"}
                        </Button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}