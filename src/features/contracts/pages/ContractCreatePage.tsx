import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useBlueprintStore } from "../../blueprints/blueprint.store.js";
import { useContractStore } from "../contract.store.js";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export default function ContractCreatePage() {
  const navigate = useNavigate();

  const blueprints = useBlueprintStore((s) => s.blueprints);
  const getBlueprint = useBlueprintStore((s) => s.getBlueprint);

  const createContractFromBlueprint = useContractStore(
    (s) => s.createContractFromBlueprint
  );

  const [name, setName] = useState("");
  const [blueprintId, setBlueprintId] = useState(
    blueprints?.[0]?.id || ""
  );

  return (
    <Card className="rounded-2xl">
      <CardHeader>
        <CardTitle>Create Contract</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4 max-w-xl">
        <div className="grid gap-2">
          <Label>Contract name</Label>
          <Input
            className="rounded-xl"
            value={name}
            placeholder="e.g. Rahul Employment Contract"
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="grid gap-2">
          <Label>Select blueprint</Label>
          <select
            className="h-10 rounded-xl border bg-white px-3 text-sm"
            value={blueprintId}
            onChange={(e) => setBlueprintId(e.target.value)}
          >
            {blueprints.map((bp) => (
              <option key={bp.id} value={bp.id}>
                {bp.name}
              </option>
            ))}
          </select>
        </div>

        <Button
          className="rounded-xl"
          onClick={() => {
            if (!name.trim()) {
              toast.error("Enter contract name");
              return;
            }
            if (!blueprintId) {
              toast.error("Select a blueprint");
              return;
            }
            const blueprint = getBlueprint(blueprintId);
            if (!blueprint) {
              toast.error("Blueprint not found");
              return;
            }
            const contractId = createContractFromBlueprint({
              name: name.trim(),
              blueprint,
            });
            toast.success("Contract created");
            navigate(`/contracts/${contractId}`);
          }}
          disabled={blueprints.length === 0}
        >
          Create Contract
        </Button>

        {blueprints.length === 0 && (
          <div className="rounded-xl border bg-muted/30 p-4 text-sm text-muted-foreground">
            No blueprints available. Create a blueprint first.
          </div>
        )}
      </CardContent>
    </Card>
  );
}
