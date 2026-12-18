
import { useMemo, useState } from "react";
import {
  Search,
  Eye,
  CheckCircle,
  XCircle,
  Ban,
} from "lucide-react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export type ModerationStatus =
  | "pending"
  | "approved"
  | "rejected"
  | "closed";

export interface ModeratedJob {
  id: string;
  title: string;
  companyName: string;
  location: string;
  jobType: string;
  status: ModerationStatus;
  postedAt: string;
}

interface JobModerationTableProps {
  jobs: ModeratedJob[];
  onView?: (job: ModeratedJob) => void;
  onApprove?: (job: ModeratedJob) => void;
  onReject?: (job: ModeratedJob) => void;
  onClose?: (job: ModeratedJob) => void;
}

const statusStyles: Record<ModerationStatus, string> = {
  pending: "bg-yellow-100 text-yellow-800 hover:bg-yellow-100",
  approved: "bg-green-100 text-green-800 hover:bg-green-100",
  rejected: "bg-red-100 text-red-800 hover:bg-red-100",
  closed: "bg-gray-100 text-gray-800 hover:bg-gray-100",
};

export default function JobModerationTable({
  jobs,
  onView,
  onApprove,
  onReject,
  onClose,
}: JobModerationTableProps) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredJobs = useMemo(() => {
    const query = search.toLowerCase().trim();

    return jobs.filter((job) => {
      const matchesSearch = [
        job.title,
        job.companyName,
        job.location,
        job.jobType,
      ].some((value) => value.toLowerCase().includes(query));

      const matchesStatus =
        statusFilter === "all" || job.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [jobs, search, statusFilter]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-lg font-semibold">Job Moderation</h2>
          <p className="text-sm text-muted-foreground">
            Review and manage job postings across the platform.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search jobs..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="pl-9"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="h-9 rounded-md border bg-background px-3 text-sm"
            aria-label="Filter jobs by status"
          >
            <option value="all">All statuses</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
            <option value="closed">Closed</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Job Title</TableHead>
              <TableHead>Company</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Job Type</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date Posted</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {filteredJobs.length > 0 ? (
              filteredJobs.map((job) => (
                <TableRow key={job.id}>
                  <TableCell className="font-medium">
                    {job.title}
                  </TableCell>

                  <TableCell>{job.companyName}</TableCell>

                  <TableCell>{job.location}</TableCell>

                  <TableCell>{job.jobType}</TableCell>

                  <TableCell>
                    <Badge className={statusStyles[job.status]}>
                      {job.status.charAt(0).toUpperCase() +
                        job.status.slice(1)}
                    </Badge>
                  </TableCell>

                  <TableCell>
                    {new Date(job.postedAt).toLocaleDateString()}
                  </TableCell>

                  <TableCell>
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        aria-label="View job"
                        onClick={() => onView?.(job)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>

                      {job.status === "pending" && (
                        <>
                          <Button
                            variant="outline"
                            size="icon"
                            aria-label="Approve job"
                            onClick={() => onApprove?.(job)}
                          >
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </Button>

                          <Button
                            variant="outline"
                            size="icon"
                            aria-label="Reject job"
                            onClick={() => onReject?.(job)}
                          >
                            <XCircle className="h-4 w-4 text-red-600" />
                          </Button>
                        </>
                      )}

                      {job.status === "approved" && (
                        <Button
                          variant="outline"
                          size="icon"
                          aria-label="Close job"
                          onClick={() => onClose?.(job)}
                        >
                          <Ban className="h-4 w-4 text-red-600" />
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="h-24 text-center text-muted-foreground"
                >
                  No jobs found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <p className="text-sm text-muted-foreground">
        Showing {filteredJobs.length} of {jobs.length} jobs
      </p>
    </div>
  );
}