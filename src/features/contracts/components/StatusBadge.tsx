import { Badge } from "@/components/ui/badge";
import type { ContractStatus } from "../contract.rules";

const map: Record<string, "secondary" | "default" | "outline" | "destructive"> = {
  CREATED: "secondary",
  APPROVED: "default",
  SENT: "default",
  SIGNED: "default",
  LOCKED: "outline",
  REVOKED: "destructive",
};

export default function StatusBadge({ status }: { status: ContractStatus }) {
  return (
    <Badge variant={map[status] || "secondary"} className="rounded-xl">
      {status}
    </Badge>
  );
}
