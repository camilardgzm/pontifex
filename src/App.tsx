import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import DashboardPage from "./pages/DashboardPage";
import ClientesPage from "./pages/ClientesPage";
import ClienteDetailPage from "./pages/ClienteDetailPage";
import DiagnosticoPage from "./pages/Diagnostico";
import AdminCuentasPage from "./pages/AdminCuentasPage";
import ChatEstrategicoPage from "./pages/ChatEstrategicoPage";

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
        path="/kpisscore"
        element={
          <RequireAuth>
            <DiagnosticoPage/>
          </RequireAuth>

        }
        />

      <Route
        path="/chat-estrategico"
        element={
          <RequireAuth>
            <ChatEstrategicoPage />
          </RequireAuth>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />

      <Route path="/admin-cuentas" element={<AdminCuentasPage />} />

      <Route path="/chat-estrategico" element={<ChatEstrategicoPage />} />
    </Routes>
  );
}