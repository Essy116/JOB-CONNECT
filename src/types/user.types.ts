
export type UserRole = "job-seeker" | "employer" | "admin";

export type UserStatus = "active" | "inactive" | "suspended";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  profileImage?: string;
  phone?: string;
  createdAt: string;
  updatedAt: string;
}

export interface UserProfile {
  userId: string;
  bio?: string;
  location?: string;
  skills?: string[];
  resumeUrl?: string;
  linkedinUrl?: string;
  portfolioUrl?: string;
}
