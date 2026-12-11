import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Clock, AlertTriangle, Loader2 } from "lucide-react";

export function StatusBadge({ status }: { status: string }) {
  switch (status) {
    case "Indexed":
    case "Healthy":
    case "Passed":
    case "Active":
      return (
        <Badge variant="success">
          <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
          {status}
        </Badge>
      );
    case "Processing":
    case "Syncing":
      return (
        <Badge variant="mint">
          <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />
          {status}
        </Badge>
      );
    case "Pending":
    case "Invited":
    case "Review":
    case "Needs Review":
      return (
        <Badge variant="warning">
          <Clock className="h-3 w-3" aria-hidden="true" />
          {status}
        </Badge>
      );
    case "Failed":
    case "Suspended":
      return (
        <Badge variant="error">
          <AlertTriangle className="h-3 w-3" aria-hidden="true" />
          {status}
        </Badge>
      );
    default:
      return <Badge variant="default">{status}</Badge>;
  }
}

