import React from "react";
import AppShell from "../layout/AppShell";
import PageHeader from "../layout/PageHeader";
import { mock } from "../data/mock";

import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";

// -----------------------------
// Helpers
// -----------------------------
function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

function ChevronOutline({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

function TrendBadge({ value }: { value: string }) {
  const isPositive = value.trim().startsWith("+");
  const isNegative = value.trim().startsWith("-");

  const color = isPositive
    ? "text-emerald-600"
    : isNegative
    ? "text-rose-600"
    : "text-zinc-500";

  return (
    <div className={`flex items-center gap-2 text-xs font-medium ${color}`}>
      <svg
        viewBox="0 0 48 24"
        className="h-4 w-8"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.75"
        strokeLinecap="square"
        strokeLinejoin="miter"
        aria-hidden="true"
      >
        {isPositive ? (
          <>
            <path d="M2 20 L16 8 L27 16 L44 4" />
            <path d="M38 4 H44 V10" />
          </>
        ) : (
          <>
            <path d="M2 4 L16 16 L27 8 L44 20" />
            <path d="M38 20 H44 V14" />
          </>
        )}
      </svg>

      <span>{value.replace("+", "")}</span>
    </div>
  );
}

function KpiSnapshot({
  rows,
}: {
  rows: {
    label: string;
    valueText: string;
    pct: number;
  }[];
}) {
  return (
    <div className="mt-4 rounded-2xl border border-zinc-200/60 bg-white/60 p-4 backdrop-blur">
      <div className="text-xs font-medium text-zinc-600">KPI Snapshot</div>

      <div className="mt-3 space-y-3">
        {rows.map((r) => (
          <div key={r.label}>
            <div className="flex items-center justify-between text-xs text-zinc-600">
              <span>{r.label}</span>
              <span className="text-zinc-900">{r.valueText}</span>
            </div>
            <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-zinc-100">
              <div
                className="h-2 rounded-full bg-sky-400"
                style={{ width: `${clamp(r.pct, 0, 100)}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Donut({
  value,
  size = 220,
  stroke = 20,
}: {
  value: number;
  size?: number;
  stroke?: number;
}) {
  const safeValue = clamp(value, 0, 100);
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - safeValue / 100);

  return (
    <div
      className="relative grid place-items-center"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgb(228 228 231)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgb(56 189 248)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>

      <div className="absolute text-center">
        <div className="text-4xl font-semibold text-zinc-900">{safeValue}</div>
        <div className="mt-1 text-sm text-zinc-400">/100</div>
      </div>
    </div>
  );
}
// -----------------------------
// Page
// -----------------------------
type Decision = "pending" | "approved" | "rejected";

export default function DiagnosticoPage() {
  const [clientId, setClientId] = React.useState(mock.clients[0]?.id ?? "");
  const [decision, setDecision] = React.useState<Decision>("pending");

  const client = mock.clients.find((c) => c.id === clientId);

  React.useEffect(() => {
    setDecision("pending");
  }, [clientId]);

  const metricsTop = {
    dscr: { value: "1.59x", trend: "-95.9%" },
    razonCirculante: { value: "1.81", trend: "-11.3%" },
    razonDeudaActivo: { value: "65%", trend: "+44.1%" },
    actividad: { value: "65%", trend: "-19.9%" },
    roa: { value: "3.4%", trend: "-51.7%" },
    roe: { value: "9.9%", trend: "-2.93%" },
  };

  const score = 69;
  const buroTag = "A1";

  const checks = [
    { key: "buro", label: "Buró de Crédito", ok: true },
    { key: "negocio_esg", label: "Desempeño empresa + ESG", ok: false },
    { key: "fraude", label: "Aspectos Financieros", ok: false },
    { key: "operativo", label: "Cuestiones Legales Fiscales", ok: true },
    { key: "flujo", label: "Garantías", ok: false },
  ];

  const snapshotRows = [
    { label: "Aspectos Cualitativos", valueText: "33%", pct: 33 },
    { label: "Aspectos Legales", valueText: "100%", pct: 100 },
    { label: "Aspectos Fiscales", valueText: "100%", pct: 100 },
    { label: "Aspectos Financieros", valueText: "66%", pct: 66 },
    { label: "Bonus ESG", valueText: "0%", pct: 0 },
  ];

  const reasonsByKey: Record<string, string> = {
    negocio_esg:
      "Faltó CV de directivos/socios, la matriz directiva y no cuenta con informe ESG.",
    buro: "El Buró de Crédito no alcanza el criterio deseado para esta evaluación.",
    fraude: "Faltaron 5 meses de información sobre estados mensuales, flujo de efectivo y proyecciones financieras.",
    operativo: "Se identifican observaciones en el comportamiento operativo o garantías del cliente.",
    flujo: "Cumple parcialmente considerando los riesgos de los aspectos financieros.",
  };

  const sector = client?.industry ?? "General";

  const instituciones = [
    {
      id: 1,
      name: "BBVA",
      reason: "Buena alineación con el perfil financiero del cliente.",
      creditTypes: ["Simple", "Revolvente", "PyME"],
      preferredSectors: ["General", "Comercio", "Servicios"],
      location: { city: "Ciudad de México", country: "México" },
    },
    {
      id: 2,
      name: "Banorte",
      reason: "Tiene oferta competitiva para empresas del sector.",
      creditTypes: ["Simple", "Arrendamiento"],
      preferredSectors: ["Industria", "General"],
      location: { city: "Monterrey", country: "México" },
    },
    {
      id: 3,
      name: "Santander",
      reason: "Perfil adecuado para expansión y capital de trabajo.",
      creditTypes: ["Capital de trabajo", "Revolvente"],
      preferredSectors: ["Servicios", "General"],
      location: { city: "Guadalajara", country: "México" },
    },
    {
      id: 4,
      name: "HSBC",
      reason: "Puede ofrecer opciones flexibles según historial y liquidez.",
      creditTypes: ["Simple", "Factoraje"],
      preferredSectors: ["Comercio", "General"],
      location: { city: "Puebla", country: "México" },
    },
    {
      id: 5,
      name: "Scotiabank",
      reason: "Institución con productos viables para este tipo de cliente.",
      creditTypes: ["PyME", "Simple"],
      preferredSectors: ["General", "Manufactura"],
      location: { city: "Querétaro", country: "México" },
    },
  ];

  return (
    <AppShell>
      <PageHeader
        title=""
        subtitle=""
        actions={
          <div className="flex items-center gap-2">
            <Select value={clientId} onValueChange={setClientId}>
              <SelectTrigger className="w-[260px] rounded-2xl">
                <SelectValue placeholder="Selecciona cliente" />
              </SelectTrigger>
              <SelectContent>
                {mock.clients.map((c) => (
                  <SelectItem key={c.id} value={c.id}>
                    {c.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        }
      />

      {/* MÉTRICAS SUPERIORES */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-6">
        <Card className="rounded-3xl border border-zinc-200/60 border-l-4 border-l-emerald-300 bg-white shadow-sm">
          <CardHeader className="pb-1">
            <CardTitle className="text-xs text-zinc-500">DSCR</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-2xl font-semibold">{metricsTop.dscr.value}</div>
            <TrendBadge value={metricsTop.dscr.trend} />
          </CardContent>
        </Card>

        <Card className="rounded-3xl border border-zinc-200/60 border-l-4 border-l-amber-300 bg-white shadow-sm">
          <CardHeader className="pb-1">
            <CardTitle className="text-xs text-zinc-500">Razón circulante</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-2xl font-semibold">{metricsTop.razonCirculante.value}</div>
            <TrendBadge value={metricsTop.razonCirculante.trend} />
          </CardContent>
        </Card>

        <Card className="rounded-3xl border border-zinc-200/60 border-l-4 border-l-sky-300 bg-white shadow-sm">
          <CardHeader className="pb-1">
            <CardTitle className="text-xs text-zinc-500">Razón de deuda/activo</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-2xl font-semibold">{metricsTop.razonDeudaActivo.value}</div>
            <TrendBadge value={metricsTop.razonDeudaActivo.trend} />
          </CardContent>
        </Card>

        <Card className="rounded-3xl border border-zinc-200/60 border-l-4 border-l-cyan-300 bg-white shadow-sm">
          <CardHeader className="pb-1">
            <CardTitle className="text-xs text-zinc-500">Actividad</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-2xl font-semibold">{metricsTop.actividad.value}</div>
            <TrendBadge value={metricsTop.actividad.trend} />
          </CardContent>
        </Card>

        <Card className="rounded-3xl border border-zinc-200/60 border-l-4 border-l-violet-300 bg-white shadow-sm">
          <CardHeader className="pb-1">
            <CardTitle className="text-xs text-zinc-500">ROA</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-2xl font-semibold">{metricsTop.roa.value}</div>
            <TrendBadge value={metricsTop.roa.trend} />
          </CardContent>
        </Card>

        <Card className="rounded-3xl border border-zinc-200/60 border-l-4 border-l-rose-300 bg-white shadow-sm">
          <CardHeader className="pb-1">
            <CardTitle className="text-xs text-zinc-500">ROE</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-2xl font-semibold">{metricsTop.roe.value}</div>
            <TrendBadge value={metricsTop.roe.trend} />
          </CardContent>
        </Card>
      </div>

      {/* SCORE + CHECKLIST + TABLA */}
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <Card className="rounded-3xl border-0 bg-white shadow-[0_20px_60px_rgba(2,132,199,0.10)] md:col-span-3">
          <CardHeader>
            <CardTitle className="text-sm">{client?.name} — Score</CardTitle>
          </CardHeader>

          <CardContent className="grid items-start gap-6 lg:grid-cols-2">
            <div className="flex flex-col items-center justify-center">
              <div className="flex w-full max-w-[520px] flex-col items-center">
                <Donut value={score} />

                <div className="mt-4 inline-flex items-center rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-medium text-sky-700">
                  Buró de Crédito: {buroTag}
                </div>

                <div className="w-full">
                  <KpiSnapshot rows={snapshotRows} />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl border border-zinc-200/60 bg-white p-4 shadow-[0_8px_30px_rgba(56,189,248,0.25)]">
                <div className="mb-3 flex items-center justify-between">
                  <div className="text-sm font-medium text-zinc-900">Checklist</div>
                  <span
                    className={`rounded-full border px-2 py-1 text-xs ${
                      decision === "approved"
                        ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                        : decision === "rejected"
                        ? "border-rose-200 bg-rose-50 text-rose-700"
                        : "border-zinc-200 bg-zinc-50 text-zinc-700"
                    }`}
                  >
                    {decision === "approved"
                      ? "Aprobado"
                      : decision === "rejected"
                      ? "Rechazado"
                      : "Pendiente"}
                  </span>
                </div>

                <div className="space-y-2">
                  {checks.map((c) => {
                    const reason = reasonsByKey[c.key] ?? "Sin información adicional.";

                    return (
                      <div
                        key={c.label}
                        className="rounded-2xl border border-zinc-200/60 bg-white px-3 py-2"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="text-sm text-zinc-800">{c.label}</div>

                          <div className="flex min-w-[220px] items-center justify-end gap-2">
                            {c.ok ? (
                              <div className="pointer-events-none h-8 w-[130px] opacity-0" />
                            ) : (
                              <details className="group w-[130px]">
                                <summary className="inline-flex h-8 w-full cursor-pointer list-none items-center justify-center gap-2 rounded-full border border-zinc-200/70 bg-white select-none hover:bg-zinc-50">
                                  <span className="text-xs text-zinc-700">Ver razones</span>
                                  <ChevronOutline className="h-4 w-4 text-zinc-600 transition-transform group-open:rotate-180" />
                                </summary>

                                <div className="mt-2 rounded-2xl border border-zinc-200/60 bg-zinc-50 p-3 text-xs leading-relaxed text-zinc-600">
                                  {reason}
                                </div>
                              </details>
                            )}

                            <span
                              className={`inline-flex h-8 w-8 items-center justify-center rounded-full border text-xs ${
                                c.ok
                                  ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                                  : "border-rose-200 bg-rose-50 text-rose-700"
                              }`}
                            >
                              {c.ok ? "✓" : "✕"}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* DECISIÓN */}
              <div className="rounded-2xl border border-zinc-200/60 bg-white p-5">
                <div className="mb-4 text-sm font-semibold text-zinc-900">Decisión</div>

                <div className="grid grid-cols-2 gap-3">
                  <Button
                    onClick={() => setDecision("approved")}
                    className={`h-12 rounded-xl text-sm font-semibold transition-all ${
                      decision === "approved"
                        ? "bg-emerald-600 text-white shadow-lg shadow-emerald-200 hover:bg-emerald-600"
                        : "bg-emerald-500 text-white hover:bg-emerald-600"
                    }`}
                  >
                    ✓ Aprobar
                  </Button>

                  <Button
                    onClick={() => setDecision("rejected")}
                    className={`h-12 rounded-xl text-sm font-semibold transition-all ${
                      decision === "rejected"
                        ? "bg-rose-600 text-white shadow-lg shadow-rose-200 hover:bg-rose-600"
                        : "bg-rose-500 text-white hover:bg-rose-600"
                    }`}
                  >
                    ✕ Rechazar
                  </Button>
                </div>

                {decision === "rejected" && (
                  <div className="mt-3 text-xs text-rose-700">
                    Diagnóstico rechazado. No se mostrarán instituciones financieras.
                  </div>
                )}

                <div className="mt-5">
                  <button
  type="button"
  onClick={() => {
    const link = document.createElement("a");
    link.href = "/Petreos y Asfaltos S.A de C.V_Informe_Integral.pdf";
    link.download = "Petreos y Asfaltos S.A de C.V_Informe_Integral.pdf";
    link.click();
  }}
  className="flex w-full items-center justify-center gap-2 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm font-semibold text-sky-700 transition hover:bg-sky-100"
>
  ⬇ Descargar Informe Integral
</button>
                </div>
              </div>
            </div>
          </CardContent>

          {decision === "approved" && (
            <div className="px-6 pb-6">
              <div className="mb-3 mt-2 flex items-center justify-between">
                <div className="text-sm font-medium text-zinc-900">
                  Top 5 instituciones — {sector}
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-zinc-200/60 bg-white">
                <table className="w-full text-sm">
                  <thead className="bg-zinc-50">
                    <tr className="text-left">
                      <th className="px-4 py-3 font-medium text-zinc-700">#</th>
                      <th className="px-4 py-3 font-medium text-zinc-700">Institución</th>
                      <th className="px-4 py-3 font-medium text-zinc-700">Motivo</th>
                      <th className="px-4 py-3 font-medium text-zinc-700">Factores</th>
                    </tr>
                  </thead>

                  <tbody>
                    {instituciones.map((i, idx) => (
                      <tr
                        key={i.id ?? `${i.name}-${idx}`}
                        className="border-t border-zinc-200/60"
                      >
                        <td className="px-4 py-3 text-zinc-600">{idx + 1}</td>
                        <td className="px-4 py-3 font-medium text-zinc-900">{i.name ?? "—"}</td>
                        <td className="px-4 py-3 text-zinc-600">{i.reason ?? "—"}</td>
                        <td className="px-4 py-3">
                          <details className="group">
                            <summary className="inline-flex cursor-pointer list-none select-none items-center gap-2 rounded-full border border-zinc-200/70 bg-white px-3 py-1 hover:bg-zinc-50">
                              Ver
                              <ChevronOutline className="h-4 w-4 text-zinc-600 transition-transform group-open:rotate-180" />
                            </summary>

                            <div className="mt-3 rounded-2xl border border-zinc-200/60 bg-zinc-50 p-4">
                              <table className="w-full text-xs">
                                <thead>
                                  <tr className="text-left text-zinc-700">
                                    <th className="py-2 pr-3 font-medium">Empresa</th>
                                    <th className="py-2 pr-3 font-medium">Tipo Crédito</th>
                                    <th className="py-2 pr-3 font-medium">Sectores Preferentes</th>
                                    <th className="py-2 font-medium">Ubicación</th>
                                  </tr>
                                </thead>
                                <tbody className="text-zinc-700">
                                  <tr className="border-t border-zinc-200/60">
                                    <td className="py-2 pr-3">{i.name ?? "—"}</td>
                                    <td className="py-2 pr-3">
                                      <div className="flex flex-wrap gap-1">
                                        {(i.creditTypes ?? []).slice(0, 4).map((t, k) => (
                                          <span
                                            key={`${t}-${k}`}
                                            className="rounded-full border border-zinc-200 bg-white px-2 py-1"
                                          >
                                            {t}
                                          </span>
                                        ))}
                                      </div>
                                    </td>
                                    <td className="py-2 pr-3">
                                      {(i.preferredSectors ?? []).join(", ") || "—"}
                                    </td>
                                    <td className="py-2">
                                      {i.location?.city ?? "—"}, {i.location?.country ?? "—"}
                                    </td>
                                  </tr>
                                </tbody>
                              </table>
                            </div>
                          </details>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </Card>
      </div>
    </AppShell>
  );
}