import { useNavigate, useParams } from "react-router-dom";
import { useBlueprintStore } from "../blueprint.store";
import BlueprintCanvas from "../components/BlueprintCanvas";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function BlueprintDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const blueprint = useBlueprintStore((s) => (id ? s.getBlueprint(id) : undefined));

  if (!blueprint) {
    return <div className="rounded-xl border bg-muted/30 p-6">Blueprint not found.</div>;
  }

  return (
    <div className="grid gap-4">
      <Card className="rounded-2xl">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>{blueprint.name}</CardTitle>
          <div className="flex gap-2">
            <Button className="rounded-xl" variant="secondary" onClick={() => navigate("/blueprints")}>
              Back
            </Button>
            <Button className="rounded-xl" onClick={() => navigate("/contracts/new")}>
              Create Contract
            </Button>
          </div>
        </CardHeader>

        <CardContent className="text-sm text-muted-foreground">
          Fields: {blueprint.fields.length} • Created {new Date(blueprint.createdAt).toLocaleString()}
        </CardContent>
      </Card>

      <BlueprintCanvas fields={blueprint.fields} readOnly />
    </div>
  );
}
