export type ContractStatus =
  | "CREATED"
  | "APPROVED"
  | "SENT"
  | "SIGNED"
  | "LOCKED"
  | "REVOKED";

export const transitions: Record<ContractStatus, ContractStatus[]> = {
  CREATED: ["APPROVED", "REVOKED"],
  APPROVED: ["SENT"],
  SENT: ["SIGNED", "REVOKED"],
  SIGNED: ["LOCKED"],
  LOCKED: [],
  REVOKED: [],
};

export function canTransition(from: ContractStatus, to: ContractStatus) {
  return transitions[from]?.includes(to);
}

export function isEditable(status: ContractStatus) {
  return status !== "LOCKED" && status !== "REVOKED";
}

export function groupTab(status: ContractStatus) {
  if (status === "REVOKED") return "REVOKED";
  if (status === "SIGNED" || status === "LOCKED") return "SIGNED";
  if (status === "CREATED" || status === "APPROVED") return "PENDING";
  return "ACTIVE";
}
