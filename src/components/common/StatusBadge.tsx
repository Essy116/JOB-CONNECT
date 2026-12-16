
import { Badge } from "@/components/ui/badge";

type Status =
  | "pending"
  | "under_review"
  | "shortlisted"
  | "rejected"
  | "hired"
  | "approved"
  | "active"
  | "inactive"
  | "closed";

interface StatusBadgeProps {
  status: Status;
}

const statusStyles: Record<Status, string> = {
  pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
  under_review: "bg-blue-100 text-blue-800 border-blue-200",
  shortlisted: "bg-green-100 text-green-800 border-green-200",
  rejected: "bg-red-100 text-red-800 border-red-200",
  hired: "bg-emerald-100 text-emerald-800 border-emerald-200",
  approved: "bg-green-100 text-green-800 border-green-200",
  active: "bg-green-100 text-green-800 border-green-200",
  inactive: "bg-gray-100 text-gray-800 border-gray-200",
  closed: "bg-gray-100 text-gray-800 border-gray-200",
};

const statusLabels: Record<Status, string> = {
  pending: "Pending",
  under_review: "Under Review",
  shortlisted: "Shortlisted",
  rejected: "Rejected",
  hired: "Hired",
  approved: "Approved",
  active: "Active",
  inactive: "Inactive",
  closed: "Closed",
};

const StatusBadge = ({ status }: StatusBadgeProps) => {
  return (
    <Badge
      variant="outline"
      className={statusStyles[status]}
    >
      {statusLabels[status]}
    </Badge>
  );
};

export default StatusBadge;
