import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import FieldPalette from "../components/FieldPalette";
import BlueprintCanvas from "../components/BlueprintCanvas";
import { useBlueprintStore, FieldType } from "../blueprint.store";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export default function BlueprintCreatePage() {
  const navigate = useNavigate();
  const createBlueprint = useBlueprintStore((s) => s.createBlueprint);
  const addField = useBlueprintStore((s) => s.addField);

  const [name, setName] = useState("");
  const [label, setLabel] = useState("");
  const [selectedType, setSelectedType] = useState<FieldType>("TEXT");

  const [bpId, setBpId] = useState<string | null>(null);

  const blueprint = useBlueprintStore((s) => (bpId ? s.getBlueprint(bpId) : undefined));

  const canPlace = useMemo(() => !!bpId && label.trim().length > 0, [bpId, label]);

  return (
    <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle>Create Blueprint</CardTitle>
        </CardHeader>

        <CardContent className="grid gap-4">
          <div className="grid gap-2">
            <Label>Blueprint name</Label>
            <Input
              className="rounded-xl"
              placeholder="e.g. Employment Contract"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <Button
              className="rounded-xl"
              disabled={!!bpId}
              onClick={() => {
                if (!name.trim()) {
                  toast.error("Enter blueprint name");
                  return;
                }
                const newId = createBlueprint(name.trim());
                setBpId(newId);
                toast.success("Blueprint created");
              }}
            >
              Create Blueprint
            </Button>
          </div>

          <div className="h-px bg-border" />

          <div className="grid gap-2">
            <Label>Field label</Label>
            <Input
              className="rounded-xl"
              disabled={!bpId}
              placeholder="e.g. Employee Name"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
            />
          </div>

          <div className="grid gap-2">
            <Label>Field type</Label>
            <FieldPalette selected={selectedType} onSelect={setSelectedType} />
          </div>

          <Button
            className="rounded-xl"
            variant="secondary"
            onClick={() => navigate("/blueprints")}
          >
            Done
          </Button>
        </CardContent>
      </Card>

      <div className="grid gap-3">
        <div>
          <div className="text-lg font-semibold">Canvas</div>
          <div className="text-sm text-muted-foreground">Click to place fields</div>
        </div>

        <BlueprintCanvas
          fields={blueprint?.fields ?? []}
          onPlace={(x, y) => {
            if (!canPlace) {
              toast.error("Create blueprint and enter label first");
              return;
            }

            addField(bpId!, {
              type: selectedType,
              label: label.trim(),
              position: { x, y },
            });

            toast.success("Field added");
            setLabel("");
          }}
        />
      </div>
    </div>
  );
}
