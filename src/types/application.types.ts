
export type ApplicationStatus =
  | "pending"
  | "under_review"
  | "shortlisted"
  | "rejected"
  | "hired";

export interface Application {
  id: string;
  jobId: string;
  applicantId: string;
  resumeUrl: string;
  coverLetter?: string;
  status: ApplicationStatus;
  appliedAt: string;
  updatedAt?: string;
}

export interface ApplicationDetails extends Application {
  jobTitle: string;
  companyName: string;
  applicantName: string;
  applicantEmail: string;
}
