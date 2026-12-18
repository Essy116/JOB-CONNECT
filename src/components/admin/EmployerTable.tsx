
import { useMemo, useState } from "react";
import { Search, Eye, CheckCircle, XCircle } from "lucide-react";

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

export type EmployerStatus = "pending" | "approved" | "rejected";

export interface Employer {
  id: string;
  companyName: string;
  contactName: string;
  email: string;
  industry: string;
  status: EmployerStatus;
  registeredAt: string;
}

interface EmployerTableProps {
  employers: Employer[];
  onView?: (employer: Employer) => void;
  onApprove?: (employer: Employer) => void;
  onReject?: (employer: Employer) => void;
}

const statusStyles: Record<EmployerStatus, string> = {
  pending: "bg-yellow-100 text-yellow-800 hover:bg-yellow-100",
  approved: "bg-green-100 text-green-800 hover:bg-green-100",
  rejected: "bg-red-100 text-red-800 hover:bg-red-100",
};

export default function EmployerTable({
  employers,
  onView,
  onApprove,
  onReject,
}: EmployerTableProps) {
  const [search, setSearch] = useState("");

  const filteredEmployers = useMemo(() => {
    const query = search.toLowerCase().trim();

    return employers.filter((employer) =>
      [
        employer.companyName,
        employer.contactName,
        employer.email,
        employer.industry,
        employer.status,
      ].some((value) => value.toLowerCase().includes(query))
    );
  }, [employers, search]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold">Employers</h2>
          <p className="text-sm text-muted-foreground">
            Manage registered employer accounts.
          </p>
        </div>

        <div className="relative w-full sm:max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search employers..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      <div className="overflow-x-auto rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Company</TableHead>
              <TableHead>Contact Person</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Industry</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Registered</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {filteredEmployers.length > 0 ? (
              filteredEmployers.map((employer) => (
                <TableRow key={employer.id}>
                  <TableCell className="font-medium">
                    {employer.companyName}
                  </TableCell>

                  <TableCell>{employer.contactName}</TableCell>

                  <TableCell>{employer.email}</TableCell>

                  <TableCell>{employer.industry}</TableCell>

                  <TableCell>
                    <Badge className={statusStyles[employer.status]}>
                      {employer.status.charAt(0).toUpperCase() +
                        employer.status.slice(1)}
                    </Badge>
                  </TableCell>

                  <TableCell>
                    {new Date(employer.registeredAt).toLocaleDateString()}
                  </TableCell>

                  <TableCell>
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        aria-label="View employer"
                        onClick={() => onView?.(employer)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>

                      {employer.status === "pending" && (
                        <>
                          <Button
                            variant="outline"
                            size="icon"
                            aria-label="Approve employer"
                            onClick={() => onApprove?.(employer)}
                          >
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </Button>

                          <Button
                            variant="outline"
                            size="icon"
                            aria-label="Reject employer"
                            onClick={() => onReject?.(employer)}
                          >
                            <XCircle className="h-4 w-4 text-red-600" />
                          </Button>
                        </>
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
                  No employers found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <p className="text-sm text-muted-foreground">
        Showing {filteredEmployers.length} of {employers.length} employers
      </p>
    </div>
  );
}
