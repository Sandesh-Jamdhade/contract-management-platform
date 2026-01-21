import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import { Toaster } from "@/components/ui/sonner";

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-50 via-white to-slate-50">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-8">
        <Outlet />
      </main>

      <Toaster richColors />
    </div>
  );
}
