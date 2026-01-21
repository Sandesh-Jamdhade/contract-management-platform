import { create } from "zustand";
import { load, save } from "@/shared/utils/storage";
import { id } from "@/shared/utils/id";
import { canTransition, ContractStatus } from "./contract.rules";
import type { Blueprint } from "@/features/blueprints/blueprint.store";

export type ContractField = {
  id: string;
  type: "TEXT" | "DATE" | "SIGNATURE" | "CHECKBOX";
  label: string;
  position: { x: number; y: number };
  value: string | boolean;
};

export type Contract = {
  id: string;
  name: string;
  blueprintId: string;
  blueprintName: string;
  createdAt: string;
  status: ContractStatus;
  fields: ContractField[];
};

type ContractState = {
  contracts: Contract[];
  createContractFromBlueprint: (args: { name: string; blueprint: Blueprint }) => string;
  getContract: (id: string) => Contract | undefined;
  updateFieldValue: (args: { contractId: string; fieldId: string; value: string | boolean }) => void;
  transitionStatus: (args: { contractId: string; to: ContractStatus }) => { ok: boolean; error?: string };
};

const KEY = "cmp_contracts_v1";

export const useContractStore = create<ContractState>((set, get) => ({
  contracts: load(KEY, [] as Contract[]),

  createContractFromBlueprint: ({ name, blueprint }) => {
    const contractId = id("ct");

    const contract: Contract = {
      id: contractId,
      name,
      blueprintId: blueprint.id,
      blueprintName: blueprint.name,
      createdAt: new Date().toISOString(),
      status: "CREATED",
      fields: blueprint.fields.map((f) => ({
        id: f.id,
        type: f.type,
        label: f.label,
        position: f.position,
        value: f.type === "CHECKBOX" ? false : "",
      })),
    };

    const updated = [contract, ...get().contracts];
    save(KEY, updated);
    set({ contracts: updated });

    return contractId;
  },

  getContract: (contractId) => get().contracts.find((c) => c.id === contractId),

  updateFieldValue: ({ contractId, fieldId, value }) => {
    const updated = get().contracts.map((c) =>
      c.id === contractId
        ? { ...c, fields: c.fields.map((f) => (f.id === fieldId ? { ...f, value } : f)) }
        : c
    );

    save(KEY, updated);
    set({ contracts: updated });
  },

  transitionStatus: ({ contractId, to }) => {
    const contract = get().contracts.find((c) => c.id === contractId);
    if (!contract) return { ok: false, error: "Contract not found" };

    if (!canTransition(contract.status, to)) {
      return { ok: false, error: "Invalid status transition" };
    }

    const updated = get().contracts.map((c) => (c.id === contractId ? { ...c, status: to } : c));
    save(KEY, updated);
    set({ contracts: updated });

    return { ok: true };
  },
}));
