import { useNavigate, useParams } from "react-router-dom";
import { useContractStore } from "../contract.store";
import { ContractStatus, isEditable } from "../contract.rules";
import ContractLifecycle from "../components/ContractLifecycle";
import ContractCanvas from "../components/ContractCanvas";
import StatusBadge from "../components/StatusBadge";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function ContractDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const contract = useContractStore((s) => (id ? s.getContract(id) : undefined));
  const updateFieldValue = useContractStore((s) => s.updateFieldValue);
  const transitionStatus = useContractStore((s) => s.transitionStatus);

  if (!contract) {
    return (
      <div className="rounded-xl border bg-muted/30 p-6">
        Contract not found.
      </div>
    );
  }

  const editable = isEditable(contract.status);

  return (
    <div className="grid gap-4">
      <Card className="rounded-2xl">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            {contract.name} <StatusBadge status={contract.status} />
          </CardTitle>

          <div className="flex gap-2">
            <Button
              className="rounded-xl"
              variant="secondary"
              onClick={() => navigate("/")}
            >
              Back
            </Button>
          </div>
        </CardHeader>

        <CardContent className="text-sm text-muted-foreground">
          Blueprint: {contract.blueprintName} • Created{" "}
          {new Date(contract.createdAt).toLocaleString()}
        </CardContent>
      </Card>

      {contract.status === "REVOKED" && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          This contract is <b>REVOKED</b>. It cannot proceed further.
        </div>
      )}

      <ContractLifecycle
        status={contract.status}
        onTransition={(to: ContractStatus) => {
          const res = transitionStatus({ contractId: contract.id, to });
          if (!res.ok) toast.error(res.error || "Transition failed");
          else toast.success(`Moved to ${to}`);
        }}
      />

      <ContractCanvas
        fields={contract.fields}
        editable={editable}
        onChange={(fieldId, value) =>
          updateFieldValue({
            contractId: contract.id,
            fieldId,
            value,
          })
        }
      />
    </div>
  );
}
