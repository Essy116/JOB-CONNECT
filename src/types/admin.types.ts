export type UserRole = "job-seeker" | "employer" | "admin"

export interface AuthUser {
  id: string
  fullName: string
  email: string
  role: UserRole
}