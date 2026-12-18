import { Badge } from "@/components/ui/badge"

const variants: Record<string, "default" | "secondary" | "destructive"> = {
  Active: "default",
  Approved: "default",
  Pending: "secondary",
  Suspended: "destructive",
  Rejected: "destructive",
}

export default function StatusBadge({ status }: { status: string }) {
  return <Badge variant={variants[status] ?? "secondary"}>{status}</Badge>
}