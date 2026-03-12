"use client"

import ChatHistoricoClientes from "../components/ui/chat/ChatClientes"
import AppShell from "../layout/AppShell"

export default function ChatEstrategicoPage() {
  return (
    <AppShell>
    <div className="space-y-6 px-0 py-4">

      {/* HEADER */}

      <div>
        <h1 className="text-xl font-semibold text-zinc-900">
          Chat estratégico
        </h1>

        <p className="text-sm text-zinc-500 mt-1">
          Consulta información histórica de clientes, créditos aprobados o rechazados
          e instituciones financieras con mejor match por sector.
        </p>
      </div>

      {/* CHAT */}

      <ChatHistoricoClientes />

    </div>

    </AppShell>
  )
}