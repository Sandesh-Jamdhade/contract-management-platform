import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

type ContractField = {
  id: string;
  type: "TEXT" | "DATE" | "SIGNATURE" | "CHECKBOX";
  label: string;
  position: { x: number; y: number };
  value: string | boolean;
};

export default function ContractCanvas({
  fields,
  editable,
  onChange,
}: {
  fields: ContractField[];
  editable: boolean;
  onChange: (fieldId: string, value: string | boolean) => void;
}) {
  return (
    <div className="relative h-[520px] w-full overflow-hidden rounded-2xl border bg-white shadow-sm">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,#e5e7eb_1px,transparent_0)] [background-size:22px_22px]" />

      {!editable && (
        <div className="absolute left-4 top-4 z-10 rounded-xl border bg-white/90 px-3 py-2 text-xs text-muted-foreground shadow-sm">
          Contract is not editable in this status.
        </div>
      )}

      {fields.map((f) => (
        <div
          key={f.id}
          className="absolute z-20 w-[220px]"
          style={{ left: f.position.x, top: f.position.y }}
        >
          <div className="mb-1 flex items-center justify-between">
            <div className="text-xs font-medium">{f.label}</div>
            <Badge variant="secondary" className="rounded-xl text-[10px]">
              {f.type}
            </Badge>
          </div>

          {f.type === "CHECKBOX" ? (
            <div className="flex items-center gap-2 rounded-xl border bg-white px-3 py-2">
              <Checkbox
                checked={!!f.value}
                disabled={!editable}
                onCheckedChange={(v) => onChange(f.id, !!v)}
              />
              <span className="text-xs text-muted-foreground">Checked</span>
            </div>
          ) : (
            <Input
              value={String(f.value ?? "")}
              disabled={!editable}
              placeholder={
                f.type === "SIGNATURE"
                  ? "Type signature name..."
                  : "Enter value..."
              }
              onChange={(e) => onChange(f.id, e.target.value)}
              className="rounded-xl"
              type={f.type === "DATE" ? "date" : "text"}
            />
          )}
        </div>
      ))}
    </div>
  );
}
