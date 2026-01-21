import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useContractStore } from "../contract.store";
import StatusBadge from "../components/StatusBadge";

import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Plus, PlusCircle } from "lucide-react";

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

  return (
    <div className="grid gap-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Contracts</h1>
          <p className="text-sm text-muted-foreground">
            Create contracts from blueprints and manage lifecycle status.
          </p>
        </div>

        <Button className="rounded-xl shadow-sm" onClick={() => navigate("/contracts/new")}>
          <Plus className="mr-2 h-4 w-4" />
          New Contract
        </Button>
      </div>

      {/* Tabs */}
      <Card className="rounded-2xl shadow-sm">
        <CardContent className="p-4">
          <Tabs value={tab} onValueChange={setTab}>
            <TabsList className="grid w-full grid-cols-4 rounded-xl">
              <TabsTrigger value="ACTIVE">Active</TabsTrigger>
              <TabsTrigger value="PENDING">Pending</TabsTrigger>
              <TabsTrigger value="SIGNED">Signed</TabsTrigger>
              <TabsTrigger value="REVOKED">Revoked</TabsTrigger>
            </TabsList>
          </Tabs>
        </CardContent>
      </Card>

      {/* List */}
      <div className="grid gap-3">
        {filtered.length === 0 ? (
          <Card className="rounded-2xl border bg-white/80 backdrop-blur shadow-sm">
            <CardContent className="p-10 text-center">
              <div className="text-lg font-semibold">No contracts yet</div>
              <div className="mt-1 text-sm text-muted-foreground">
                Create your first contract to see it appear here.
              </div>
              <Button className="mt-4 rounded-xl" onClick={() => navigate("/contracts/new")}>
                <PlusCircle className="mr-2 h-4 w-4 opacity-80" />
                Create Contract
              </Button>
            </CardContent>
          </Card>
        ) : (
          filtered.map((c) => (
            <button
              key={c.id}
              onClick={() => navigate(`/contracts/${c.id}`)}
              className="group w-full rounded-2xl border bg-white p-4 text-left shadow-sm transition hover:-translate-y-[1px] hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-base font-semibold group-hover:text-primary">
                    {c.name}
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">
                    Blueprint: {c.blueprintName} • {new Date(c.createdAt).toLocaleString()}
                  </div>
                </div>
                <StatusBadge status={c.status} />
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  );
}
