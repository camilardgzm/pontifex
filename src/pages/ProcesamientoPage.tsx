import React from "react";
import { Download, Wand2, Sparkles } from "lucide-react";
import AppShell from "../layout/AppShell";
import PageHeader from "../layout/PageHeader";
import { mock } from "../data/mock";

import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";

function cn(...classes: Array<string | false | undefined | null>) {
  return classes.filter(Boolean).join(" ");
}

export default function ProcesamientoPage() {
  const [clientId, setClientId] = React.useState(mock.clients[0].id);

  const clientDocs = mock.documents.filter((d) => d.clientId === clientId);

  // Último master de ese cliente (por fecha de creación)
  const lastMaster = [...mock.masterClientes]
    .filter((m) => m.clientId === clientId)
    .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)))[0];

  const badgeVariant = lastMaster?.estado === "listo" ? "default" : "destructive";
  const estadoLabel = lastMaster?.estado === "listo" ? "Listo" : lastMaster ? "Error" : "";

  const clientName = mock.clients.find((c) => c.id === clientId)?.name ?? clientId;

  const processed = clientDocs.filter((d) => d.status === "Procesado").length;
  const totalDocs = clientDocs.length;

  return (
    <AppShell>
      {/* ✅ Header minimal + botón blanco con letras negras */}
      <PageHeader
        title=""
        subtitle=""
        actions={
          <div className="flex items-center gap-2">
            <div className="hidden sm:inline-flex items-center gap-2 rounded-full border border-sky-200/70 bg-sky-50/60 px-3 py-1 text-xs text-sky-700">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-white/70 ring-1 ring-sky-200/60">
                <Sparkles className="h-3.5 w-3.5 text-sky-600" />
              </span>
              {totalDocs} PDFs • {processed} procesados
            </div>

            <Button
              variant="outline"
              className="rounded-full px-5 bg-white text-black border-zinc-200 hover:bg-zinc-50"
            >
              <Wand2 className="mr-2 h-4 w-4" />
              Generar Máster
            </Button>
          </div>
        }
      />

      <div className="grid gap-4 md:grid-cols-2">
        {/* ✅ Card Cliente SOLO selector */}
<Card className="rounded-3xl border border-zinc-200/70 bg-white shadow-sm border-l-4 border-l-sky-300">
  <CardHeader className="pb-2">
    <CardTitle className="text-sm text-zinc-900">Cliente</CardTitle>
  </CardHeader>

  <CardContent className="pt-0">
    <Select value={clientId} onValueChange={setClientId}>
      <SelectTrigger className="rounded-2xl h-10">
        <SelectValue placeholder="Selecciona un cliente" />
      </SelectTrigger>
      <SelectContent>
        {mock.clients.map((c) => (
          <SelectItem key={c.id} value={c.id}>
            {c.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  </CardContent>
</Card>

        {/* ✅ Estado del Máster */}
        <Card
          className={cn(
            "rounded-3xl border border-zinc-200/70 bg-white shadow-sm",
            "border-l-4 border-l-sky-300"
          )}
        >
          <CardHeader>
            <CardTitle className="text-base text-zinc-900">
              Máster Excel más reciente
            </CardTitle>
            <div className="mt-1 text-sm text-zinc-500">
              Estado, descripción y descarga.
            </div>
          </CardHeader>

          <CardContent className="space-y-4 bg-gradient-to-br from-sky-50/40 to-white rounded-b-3xl">
            {lastMaster ? (
              <>
                <div className="rounded-2xl border border-zinc-200/70 bg-white p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-zinc-900">
                        {clientName}
                      </div>

                      <div className="mt-1 text-xs text-zinc-500">
                        Creado: {lastMaster.createdAt}
                        {lastMaster.updatedAt ? ` • Actualizado: ${lastMaster.updatedAt}` : ""}
                      </div>

                      <div className="mt-2 text-sm text-zinc-500">
                        {lastMaster.descripcion}
                      </div>
                    </div>

                    <Badge className="rounded-full" variant={badgeVariant as any}>
                      {estadoLabel}
                    </Badge>
                  </div>
                </div>

                {/* Descarga / estados */}
                {lastMaster.estado === "listo" && lastMaster.outputName ? (
                  <Button
                    variant="outline"
                    className="w-full rounded-full border-zinc-200/70 bg-white text-black hover:bg-zinc-50"
                  >
                    <Download className="mr-2 h-4 w-4" />
                    Descargar {lastMaster.outputName}
                  </Button>
                ) : lastMaster.estado === "error" ? (
                  <div className="rounded-2xl border border-rose-200/80 bg-rose-50/60 p-4 text-sm text-rose-700/90">
                    Ocurrió un error al generar el Máster. Intenta nuevamente.
                  </div>
                ) : (
                  <div className="rounded-2xl border border-zinc-200/70 bg-white p-4 text-sm text-zinc-500">
                    Cuando exista un Máster listo, aquí aparecerá el botón de descarga.
                  </div>
                )}
              </>
            ) : (
              <div className="rounded-2xl border border-zinc-200/70 bg-white p-6 text-center text-sm text-zinc-500">
                No hay Máster Excel generado para este cliente todavía.
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}