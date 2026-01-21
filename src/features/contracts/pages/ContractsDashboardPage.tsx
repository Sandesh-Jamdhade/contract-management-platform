import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useContractStore } from "../contract.store.js";
import StatusBadge from "../components/StatusBadge.js";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function ContractsDashboardPage() {
  const navigate = useNavigate();
  const contracts = useContractStore((s) => s.contracts);

  const [tab, setTab] = useState("ACTIVE");

  const filtered = useMemo(() => {
    if (tab === "ACTIVE") return contracts.filter((c) => ["CREATED", "APPROVED", "SENT"].includes(c.status));
    if (tab === "PENDING") return contracts.filter((c) => ["CREATED", "APPROVED"].includes(c.status));
    if (tab === "SIGNED") return contracts.filter((c) => ["SIGNED", "LOCKED"].includes(c.status));
    if (tab === "REVOKED") return contracts.filter((c) => c.status === "REVOKED");
    return contracts;
  }, [contracts, tab]);
<div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
  <div>
    <div className="text-2xl font-bold tracking-tight">Contracts</div>
    <div className="text-sm text-muted-foreground">
      Track your contracts with status-based lifecycle controls.
    </div>
  </div>

  <Button className="rounded-xl shadow-sm" onClick={() => navigate("/contracts/new")}>
    <Plus className="mr-2 h-4 w-4" />
    Create Contract
  </Button>
</div>

  return (
    <Card className="rounded-2xl">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Contracts</CardTitle>
        <Button className="rounded-xl" onClick={() => navigate("/contracts/new")}>
          <Plus className="mr-2 h-4 w-4" />
          New Contract
        </Button>
      </CardHeader>

      <CardContent className="grid gap-4">
        <Tabs value={tab} onValueChange={setTab}>
          <TabsList className="rounded-xl">
            <TabsTrigger value="ACTIVE">Active</TabsTrigger>
            <TabsTrigger value="PENDING">Pending</TabsTrigger>
            <TabsTrigger value="SIGNED">Signed</TabsTrigger>
            <TabsTrigger value="REVOKED">Revoked</TabsTrigger>
          </TabsList>
        </Tabs>

        {filtered.length === 0 ? (
          <div className="rounded-xl border bg-muted/30 p-6 text-sm text-muted-foreground">
            No contracts in this category.
          </div>
        ) : (
          <div className="grid gap-3">
            {filtered.map((c) => (
              <button
                key={c.id}
                onClick={() => navigate(`/contracts/${c.id}`)}
                className="w-full rounded-2xl border bg-white p-4 text-left shadow-sm transition hover:shadow-md"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="font-semibold">{c.name}</div>
                    <div className="text-xs text-muted-foreground">
                      Blueprint: {c.blueprintName} • {new Date(c.createdAt).toLocaleString()}
                    </div>
                  </div>
                  <StatusBadge status={c.status} />
                </div>
              </button>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
