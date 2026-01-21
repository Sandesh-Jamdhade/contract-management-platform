import { Button } from "@/components/ui/button";
import { transitions } from "../contract.rules.js";
import StatusBadge from "./StatusBadge.js";

export default function ContractLifecycle({ status, onTransition }) {
  const actions = transitions[status] ?? [];

  return (
    <div className="flex flex-col gap-3 rounded-2xl border bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="text-sm font-semibold">Lifecycle</div>
        <StatusBadge status={status} />
      </div>

      <div className="text-xs text-muted-foreground">
        Allowed actions from current status:
      </div>

      <div className="flex flex-wrap gap-2">
        {actions.length === 0 ? (
          <div className="text-sm text-muted-foreground">
            No actions available.
          </div>
        ) : (
          actions.map((to) => (
            <Button
              key={to}
              className="rounded-xl"
              variant={to === "REVOKED" ? "destructive" : "default"}
              onClick={() => onTransition(to)}
            >
              Move to {to}
            </Button>
          ))
        )}
      </div>
    </div>
  );
}
