import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import DashboardPage from "./pages/DashboardPage";
import ClientesPage from "./pages/ClientesPage";
import ClienteDetailPage from "./pages/ClienteDetailPage";
import DocumentosPage from "./pages/DocumentosPage";
import ProcesamientoPage from "./pages/ProcesamientoPage";
import KPIsScorePage from "./pages/KPIsScorePage";
import AdminCuentasPage from "./pages/AdminCuentasPage";

function RequireAuth({ children }: { children: React.ReactNode }) {
  // UI-only
  return <>{children}</>;
}

export default function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <RequireAuth>
            <DashboardPage />
          </RequireAuth>
        }
      />
      <Route
        path="/clientes"
        element={
          <RequireAuth>
            <ClientesPage />
          </RequireAuth>
        }
      />
      <Route
        path="/clientes/:id"
        element={
          <RequireAuth>
            <ClienteDetailPage />
          </RequireAuth>
        }
      />
      <Route
        path="/documentos"
        element={
          <RequireAuth>
            <DocumentosPage />
          </RequireAuth>
        }
      />
      <Route
        path="/procesamiento"
        element={
          <RequireAuth>
            <ProcesamientoPage />
          </RequireAuth>
        }
      />
      <Route
        path="/kpisscore"
        element={
          <RequireAuth>
            <KPIsScorePage/>
          </RequireAuth>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />

      <Route path="/admin-cuentas" element={<AdminCuentasPage />} />
    </Routes>
  );
}