import { Button } from "@/components/ui/button";
import { Calendar, CheckSquare, PenLine, Type } from "lucide-react";
import type { FieldType } from "../blueprint.store";

const fields: { type: FieldType; label: string; icon: any }[] = [
  { type: "TEXT", label: "Text", icon: Type },
  { type: "DATE", label: "Date", icon: Calendar },
  { type: "SIGNATURE", label: "Signature", icon: PenLine },
  { type: "CHECKBOX", label: "Checkbox", icon: CheckSquare },
];

export default function FieldPalette({
  selected,
  onSelect,
}: {
  selected: FieldType;
  onSelect: (t: FieldType) => void;
}) {
  return (
    <div className="grid gap-2">
      {fields.map((f) => {
        const Icon = f.icon;
        const active = selected === f.type;
        return (
          <Button
            key={f.type}
            type="button"
            variant={active ? "default" : "outline"}
            className="justify-start rounded-xl"
            onClick={() => onSelect(f.type)}
          >
            <Icon className="mr-2 h-4 w-4" />
            {f.label}
          </Button>
        );
      })}
    </div>
  );
}
