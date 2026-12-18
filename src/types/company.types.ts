
export type CompanyStatus = "pending" | "approved" | "rejected";

export interface Company {
  id: string;
  name: string;
  description: string;
  industry: string;
  location: string;
  website?: string;
  logo?: string;
  email: string;
  phone?: string;
  employerId: string;
  status: CompanyStatus;
  createdAt: string;
  updatedAt?: string;
}
