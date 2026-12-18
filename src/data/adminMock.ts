import type { AdminUser, EmployerAccount, ReportedJob } from "@/types/admin.types"

export const adminUsers: AdminUser[] = [
  { id: 1, name: "Jane Wanjiku", email: "jane@example.com", role: "job-seeker", status: "Active", joinedAt: "2026-11-02" },
  { id: 2, name: "Brian Otieno", email: "brian@example.com", role: "job-seeker", status: "Active", joinedAt: "2026-11-15" },
  { id: 3, name: "Amina Hassan", email: "amina@example.com", role: "job-seeker", status: "Suspended", joinedAt: "2026-10-21" },
  { id: 4, name: "Acme Kenya Ltd", email: "hr@acme.co.ke", role: "employer", status: "Active", joinedAt: "2026-10-30" },
  { id: 5, name: "Savanna Tech", email: "jobs@savanna.io", role: "employer", status: "Active", joinedAt: "2026-12-01" },
  { id: 6, name: "Peter Kamau", email: "peter@example.com", role: "job-seeker", status: "Active", joinedAt: "2026-12-05" },
  { id: 7, name: "Creative Hub", email: "hello@creativehub.ke", role: "employer", status: "Active", joinedAt: "2026-09-18" },
  { id: 8, name: "Site Admin", email: "admin@test.com", role: "admin", status: "Active", joinedAt: "2026-01-01" },
]

export const initialEmployers: EmployerAccount[] = [
  { id: 1, companyName: "Acme Kenya Ltd", contactEmail: "hr@acme.co.ke", industry: "Manufacturing", location: "Nairobi", submittedAt: "2026-12-10", status: "Pending" },
  { id: 2, companyName: "Savanna Tech", contactEmail: "jobs@savanna.io", industry: "Technology", location: "Nairobi", submittedAt: "2026-12-11", status: "Pending" },
  { id: 3, companyName: "Creative Hub", contactEmail: "hello@creativehub.ke", industry: "Design", location: "Kisumu", submittedAt: "2026-12-02", status: "Approved" },
  { id: 4, companyName: "Twiga Foods", contactEmail: "people@twiga.com", industry: "Agriculture", location: "Mombasa", submittedAt: "2026-11-25", status: "Approved" },
  { id: 5, companyName: "QuickCash Ltd", contactEmail: "info@quickcash.biz", industry: "Finance", location: "Unknown", submittedAt: "2026-12-12", status: "Rejected" },
]

export const initialReports: ReportedJob[] = [
  { id: 1, title: "Earn KES 500,000 from home!!!", company: "Unknown Co", reason: "Suspected scam", reportedAt: "2026-12-14" },
  { id: 2, title: "Delivery Rider", company: "FastMove", reason: "Duplicate posting", reportedAt: "2026-12-13" },
  { id: 3, title: "Office Assistant", company: "BrightPath", reason: "Misleading salary", reportedAt: "2026-12-12" },
]

// Platform-wide totals (pendingApprovals is calculated on the dashboard)
export const platformTotals = {
  totalUsers: 148,
  totalJobSeekers: 112,
  totalEmployers: 36,
  totalJobs: 54,
}