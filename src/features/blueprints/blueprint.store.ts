import { create } from "zustand";
import { load, save } from "@/shared/utils/storage";
import { id } from "@/shared/utils/id";

export type FieldType = "TEXT" | "DATE" | "SIGNATURE" | "CHECKBOX";

export type BlueprintField = {
  id: string;
  type: FieldType;
  label: string;
  position: { x: number; y: number };
};

export type Blueprint = {
  id: string;
  name: string;
  createdAt: string;
  fields: BlueprintField[];
};

type BlueprintState = {
  blueprints: Blueprint[];
  createBlueprint: (name: string) => string;
  addField: (blueprintId: string, field: Omit<BlueprintField, "id">) => void;
  getBlueprint: (blueprintId: string) => Blueprint | undefined;
};

const KEY = "cmp_blueprints_v1";

export const useBlueprintStore = create<BlueprintState>((set, get) => ({
  blueprints: load(KEY, [] as Blueprint[]),

  createBlueprint: (name) => {
    const newId = id("bp");
    const bp: Blueprint = {
      id: newId,
      name,
      createdAt: new Date().toISOString(),
      fields: [],
    };

    const updated = [bp, ...get().blueprints];
    save(KEY, updated);
    set({ blueprints: updated });

    return newId;
  },

  addField: (blueprintId, field) => {
    const updated = get().blueprints.map((bp) =>
      bp.id === blueprintId
        ? { ...bp, fields: [{ ...field, id: id("field") }, ...bp.fields] }
        : bp
    );
    save(KEY, updated);
    set({ blueprints: updated });
  },

  getBlueprint: (blueprintId) => get().blueprints.find((b) => b.id === blueprintId),
}));
