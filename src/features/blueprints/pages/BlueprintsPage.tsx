import { useNavigate } from "react-router-dom";
import { useBlueprintStore } from "../blueprint.store";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus } from "lucide-react";

export default function BlueprintsPage() {
  const navigate = useNavigate();
  const blueprints = useBlueprintStore((s) => s.blueprints);

  return (
    <Card className="rounded-2xl">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Blueprints</CardTitle>
        <Button className="rounded-xl" onClick={() => navigate("/blueprints/new")}>
          <Plus className="mr-2 h-4 w-4" />
          New Blueprint
        </Button>
      </CardHeader>

      <CardContent className="grid gap-3">
        {blueprints.length === 0 ? (
          <div className="rounded-xl border bg-muted/30 p-6 text-sm text-muted-foreground">
            No blueprints yet.
          </div>
        ) : (
          blueprints.map((bp) => (
            <button
              key={bp.id}
              className="w-full rounded-2xl border bg-white p-4 text-left shadow-sm transition hover:shadow-md"
              onClick={() => navigate(`/blueprints/${bp.id}`)}
            >
              <div className="font-semibold">{bp.name}</div>
              <div className="text-xs text-muted-foreground">
                {bp.fields.length} fields • {new Date(bp.createdAt).toLocaleString()}
              </div>
            </button>
          ))
        )}
      </CardContent>
    </Card>
  );
}
