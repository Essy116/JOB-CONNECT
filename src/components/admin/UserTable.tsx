import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import StatusBadge from "@/components/common/StatusBadge"
import EmptyState from "@/components/common/EmptyState"

export interface AdminUser {
  id: number
  name: string
  email: string
  role: "job-seeker" | "employer" | "admin"
  status: "Active" | "Suspended"
  joinedAt: string
}

interface UsersTableProps {
  users: AdminUser[]
  onToggleStatus: (id: number) => void
}

export default function UsersTable({ users, onToggleStatus }: UsersTableProps) {
  if (users.length === 0) {
    return <EmptyState title="No users found" description="Try a different search or filter." />
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Role</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Joined</TableHead>
          <TableHead className="text-right">Action</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {users.map((u) => (
          <TableRow key={u.id}>
            <TableCell>
              <p className="font-medium">{u.name}</p>
              <p className="text-xs text-muted-foreground">{u.email}</p>
            </TableCell>
            <TableCell className="capitalize">{u.role.replace("-", " ")}</TableCell>
            <TableCell>
              <StatusBadge status={u.status} />
            </TableCell>
            <TableCell>{new Date(u.joinedAt).toLocaleDateString()}</TableCell>
            <TableCell className="text-right">
              {u.role !== "admin" && (
                <Button size="sm" variant="outline" onClick={() => onToggleStatus(u.id)}>
                  {u.status === "Active" ? "Suspend" : "Reactivate"}
                </Button>
              )}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}