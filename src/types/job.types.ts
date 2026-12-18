
export type JobType =
  | "full-time"
  | "part-time"
  | "contract"
  | "internship"
  | "remote";

export type JobStatus =
  | "draft"
  | "pending"
  | "published"
  | "closed"
  | "rejected";

export type ExperienceLevel =
  | "entry-level"
  | "junior"
  | "mid-level"
  | "senior";

export interface Job {
  id: string;
  title: string;
  description: string;
  requirements: string[];
  responsibilities?: string[];
  location: string;
  jobType: JobType;
  experienceLevel: ExperienceLevel;
  salaryMin?: number;
  salaryMax?: number;
  companyId: string;
  companyName: string;
  status: JobStatus;
  deadline?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface JobFilters {
  search?: string;
  location?: string;
  jobType?: JobType;
  experienceLevel?: ExperienceLevel;
  page?: number;
  limit?: number;
}
