import { createBrowserRouter } from "react-router-dom";
import AppLayout from "./layout/AppLayout";

import ContractsDashboardPage from "@/features/contracts/pages/ContractsDashboardPage";
import ContractCreatePage from "@/features/contracts/pages/ContractCreatePage";
import ContractDetailPage from "@/features/contracts/pages/ContractDetailPage";

import BlueprintsPage from "@/features/blueprints/pages/BlueprintsPage";
import BlueprintCreatePage from "@/features/blueprints/pages/BlueprintCreatePage";
import BlueprintDetailPage from "@/features/blueprints/pages/BlueprintDetailPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <ContractsDashboardPage /> },
      { path: "contracts/new", element: <ContractCreatePage /> },
      { path: "contracts/:id", element: <ContractDetailPage /> },

      { path: "blueprints", element: <BlueprintsPage /> },
      { path: "blueprints/new", element: <BlueprintCreatePage /> },
      { path: "blueprints/:id", element: <BlueprintDetailPage /> },
    ],
  },
]);
