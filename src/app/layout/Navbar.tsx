import { NavLink, useNavigate } from "react-router-dom";
import { FileText, LayoutTemplate, PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 border-b bg-white/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        {/* Brand */}
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-3"
        >
          <div className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md">
            <FileText className="h-5 w-5" />
          </div>
          <div className="text-left">
            <div className="text-[15px] font-bold leading-tight">
              Contract Platform
            </div>
            <div className="text-xs text-muted-foreground leading-tight">
              Blueprint → Contract → Lifecycle
            </div>
          </div>
        </button>

        {/* Nav */}
        <div className="flex items-center gap-2">
          <NavLink to="/" end>
            {({ isActive }) => (
              <Button
                variant={isActive ? "default" : "ghost"}
                className="rounded-xl"
              >
                Contracts
              </Button>
            )}
          </NavLink>

          <NavLink to="/blueprints">
            {({ isActive }) => (
              <Button
                variant={isActive ? "default" : "ghost"}
                className="rounded-xl"
              >
                Blueprints
              </Button>
            )}
          </NavLink>

          <Button
            className="rounded-xl shadow-sm"
            onClick={() => navigate("/contracts/new")}
          >
            <PlusCircle className="mr-2 h-4 w-4" />
            New Contract
          </Button>
        </div>
      </div>
    </header>
  );
}
