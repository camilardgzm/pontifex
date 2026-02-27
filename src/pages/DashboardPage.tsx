import React from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Download, Users, FileText, Sheet, Clock, AlertTriangle } from "lucide-react";
import AppShell from "../layout/AppShell";
import { mock } from "../data/mock";

// ✅ Utilidad simple para clases
function cn(...classes: Array<string | false | undefined | null>) {
  return classes.filter(Boolean).join(" ");
}

type StatTone = "blue" | "purple" | "green" | "amber" | "red";

const toneStyles: Record<
  StatTone,
  { accent: string; iconWrap: string; icon: string; subtleBg: string }
> = {
  blue: {
    accent: "border-l-sky-300",
    iconWrap: "bg-sky-50 ring-sky-200/60",
    icon: "text-sky-600",
    subtleBg: "from-sky-50/60 to-white",
  },
  purple: {
    accent: "border-l-violet-300",
    iconWrap: "bg-violet-50 ring-violet-200/60",
    icon: "text-violet-600",
    subtleBg: "from-violet-50/60 to-white",
  },
  green: {
    accent: "border-l-emerald-300",
    iconWrap: "bg-emerald-50 ring-emerald-200/60",
    icon: "text-emerald-600",
    subtleBg: "from-emerald-50/60 to-white",
  },
  amber: {
    accent: "border-l-amber-300",
    iconWrap: "bg-amber-50 ring-amber-200/60",
    icon: "text-amber-600",
    subtleBg: "from-amber-50/60 to-white",
  },
  red: {
    accent: "border-l-rose-300",
    iconWrap: "bg-rose-50 ring-rose-200/60",
    icon: "text-rose-600",
    subtleBg: "from-rose-50/60 to-white",
  },
};

function StatCard({
  label,
  value,
  hint,
  tone = "blue",
  Icon,
}: {
  label: string;
  value: string;
  hint?: string;
  tone?: StatTone;
  Icon: React.ElementType;
}) {
  const t = toneStyles[tone];

  return (
    <Card
      className={cn(
        "rounded-3xl border border-zinc-200/70 bg-white shadow-sm",
        "border-l-4",
        t.accent
      )}
    >
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <CardTitle className="text-xs font-medium text-zinc-500">
              {label}
            </CardTitle>
          </div>

          <div
            className={cn(
              "grid h-9 w-9 place-items-center rounded-2xl ring-1",
              t.iconWrap
            )}
            aria-hidden="true"
          >
            <Icon className={cn("h-4 w-4", t.icon)} />
          </div>
        </div>
      </CardHeader>

      <CardContent
        className={cn("pt-0", "bg-gradient-to-br", t.subtleBg, "rounded-b-3xl")}
      >
        <div className="text-2xl font-semibold text-zinc-900">{value}</div>
        {hint && <div className="mt-1 text-xs text-zinc-500">{hint}</div>}
      </CardContent>
    </Card>
  );
}

export default function DashboardPage() {
  const processed = mock.documents.filter((d) => d.status === "Procesado").length;
  const pending = mock.documents.filter((d) => d.status !== "Procesado").length;

  // ✅ Arriba: solo los COMPLETAMENTE listos
  const mastersListos = mock.masterClientes.filter((m) => m.estado === "listo").length;

  // ✅ Para mostrar badge en la lista (sí queremos que aparezcan)
  const mastersError = mock.masterClientes.filter((m) => m.estado === "error").length;

  return (
    <AppShell>
      {/* ✅ Top stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard
          label="Clientes"
          value={String(mock.clients.length)}
          hint="Total en cartera"
          tone="green"
          Icon={Users}
        />

        <StatCard
          label="PDFs pendientes"
          value={String(pending)}
          hint={`${processed} procesados`}
          tone={pending > 0 ? "amber" : "green"}
          Icon={pending > 0 ? Clock : FileText}
        />

        {/* ✅ SOLO LISTOS */}
        <StatCard
          label="Másters generados"
          value={String(mastersListos)}
          hint={mastersListos > 0 ? "Listos para descargar" : "Aún no hay másters"}
          tone="blue"
          Icon={Sheet}
        />
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {/* ✅ Máster Clientes recientes (aquí SI salen errores) */}
        <Card className="rounded-3xl border border-zinc-200/70 bg-white shadow-sm">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between gap-3">
              <CardTitle className="text-sm font-semibold text-zinc-900">
                Máster Clientes recientes
              </CardTitle>

              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="rounded-full">
                  {mastersListos} listos
                </Badge>

                {mastersError > 0 && (
                  <Badge variant="destructive" className="rounded-full">
                    {mastersError} error
                  </Badge>
                )}
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-3">
            {mock.masterClientes.slice(0, 3).map((m) => {
              const client = mock.clients.find((c) => c.id === m.clientId);
              const isOk = m.estado === "listo";

              return (
                <div
                  key={m.id}
                  className={cn(
                    "rounded-2xl border p-4",
                    isOk
                      ? "border-emerald-200/70 bg-white"
                      : "border-rose-200/80 bg-rose-50/40"
                  )}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-zinc-900">
                        {client?.name ?? m.clientId}
                      </div>

                      <div className="mt-1 text-xs text-zinc-500">
                        Creado: {m.createdAt}
                        {m.updatedAt ? ` • Actualizado: ${m.updatedAt}` : ""}
                      </div>

                      <div className="mt-2 text-sm text-zinc-500 line-clamp-2">
                        {m.descripcion}
                      </div>
                    </div>

                    <Badge
                      className="rounded-full"
                      variant={(isOk ? "default" : "destructive") as any}
                    >
                      {isOk ? "Listo" : "Error"}
                    </Badge>
                  </div>

                  {/* ✅ Descarga si está listo */}
                  {isOk && m.outputName && (
                    <div className="mt-4">
                      <Button
                        variant="outline"
                        size="sm"
                        className="rounded-full border-zinc-200/70 bg-white text-black hover:bg-zinc-50"
                      >
                        <Download className="mr-2 h-4 w-4" />
                        Descargar {m.outputName}
                      </Button>
                    </div>
                  )}

                  {/* ✅ Mensaje si hay error (rojo suave) */}
                  {!isOk && (
                    <div className="mt-4 flex items-start gap-2 rounded-2xl border border-rose-200/80 bg-rose-50/60 p-3 text-xs text-rose-700/90">
                      <AlertTriangle className="mt-0.5 h-4 w-4 text-rose-600" />
                      <div>
                        Hubo un problema al generar el Máster. Reintenta desde Procesamiento.
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </CardContent>
        </Card>

        {/* Actividad reciente */}
        <Card className="rounded-3xl border border-zinc-200/70 bg-white shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold text-zinc-900">
              Actividad reciente
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-3">
            <div className="rounded-2xl border border-amber-200/70 bg-amber-50/40 p-4">
              <div className="flex items-center gap-2 text-sm font-medium text-zinc-900">
                <Clock className="h-4 w-4 text-amber-600" />
                Documentos
              </div>
              <div className="mt-1 text-sm text-zinc-600">
                {pending} pendientes de procesar.
              </div>
            </div>

            {/* ✅ Aquí solo mostramos listos */}
            <div className="rounded-2xl border border-sky-200/70 bg-sky-50/40 p-4">
              <div className="flex items-center gap-2 text-sm font-medium text-zinc-900">
                <Sheet className="h-4 w-4 text-sky-600" />
                Másters
              </div>
              <div className="mt-1 text-sm text-zinc-600">
                {mastersListos} disponibles para descargar.
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}