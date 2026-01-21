import { Badge } from "@/components/ui/badge";
import type { BlueprintField } from "../blueprint.store";

export default function BlueprintCanvas({
  fields,
  onPlace,
  readOnly = false,
}: {
  fields: BlueprintField[];
  onPlace?: (x: number, y: number) => void;
  readOnly?: boolean;
}) {
  return (
    
    <div className="relative h-[520px] w-full overflow-hidden rounded-2xl border bg-white shadow-xl"
>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,#e5e7eb_1px,transparent_0)] [background-size:22px_22px]" />

      {!readOnly && (
        <div className="absolute left-4 top-4 z-10 rounded-xl border bg-white/90 px-3 py-2 text-xs text-muted-foreground shadow-sm">
          Click anywhere to place field
        </div>
      )}

      <div
      
        className="absolute inset-0"
        onClick={(e) => {
          if (readOnly || !onPlace) return;
          const rect = e.currentTarget.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          onPlace(x, y);
        }}
      />

      {fields.map((f) => (
        <div key={f.id} className="absolute z-20" style={{ left: f.position.x, top: f.position.y }}>
          <Badge variant="secondary" className="rounded-xl">
            {f.label} • {f.type}
          </Badge>
        </div>
      ))}
    </div>
  );
}
