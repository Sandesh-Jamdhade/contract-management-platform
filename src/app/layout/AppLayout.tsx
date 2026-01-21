import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import { Toaster } from "@/components/ui/sonner";

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-10">
        <Outlet />
      </main>

      <Toaster richColors />
    </div>
  );
}
