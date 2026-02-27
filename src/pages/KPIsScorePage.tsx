import React from "react";
import AppShell from "../layout/AppShell";
import PageHeader from "../layout/PageHeader";
import { mock } from "../data/mock";

import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Progress } from "../components/ui/progress";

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

function normalize(value: number, min: number, max: number) {
  if (max === min) return 0;
  return clamp((value - min) / (max - min), 0, 1);
}

function computeScore(kpis: {
  esgBonusPct: number;
  antiguedadYears: number;
  buroScore: number;
  flujoEfectivoMensual: number;
  endeudamientoPct: number;
}) {
  const esg = normalize(kpis.esgBonusPct, 0, 30);
  const antig = normalize(kpis.antiguedadYears, 0, 20);
  const buro = normalize(kpis.buroScore, 300, 850);
  const flujo = normalize(kpis.flujoEfectivoMensual, 0, 200000);
  const endeud = 1 - normalize(kpis.endeudamientoPct, 0, 100);

  const w = { esg: 0.15, antig: 0.15, buro: 0.3, flujo: 0.25, endeud: 0.15 };

  const score01 =
    esg * w.esg +
    antig * w.antig +
    buro * w.buro +
    flujo * w.flujo +
    endeud * w.endeud;

  const score = Math.round(score01 * 100);

  const checks = [
    { label: "Desempeño del negocio + ESG", ok: score >= 60 },
    { label: "Buró de Crédito", ok: kpis.buroScore >= 650 },
    { label: "Fraude y antecedentes", ok: true },
    { label: "Comportamiento operativo + Garantías", ok: kpis.endeudamientoPct <= 55 },
    { label: "Flujo de efectivo", ok: kpis.flujoEfectivoMensual >= 20000 },
  ];

  return { score, checks };
}

function Donut({ value, size = 220, stroke = 20 }: { value: number; size?: number; stroke?: number }) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - clamp(value, 0, 100) / 100);

  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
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
        <div className="text-3xl font-semibold text-zinc-900">{value}%</div>
        <div className="mt-1 text-xs text-zinc-500">Score</div>
      </div>
    </div>
  );
}

// -----------------------------
// Page
// -----------------------------
export default function KPIsScorePage() {
  const [clientId, setClientId] = React.useState(mock.clients[0]?.id ?? "");

  const client = mock.clients.find((c) => c.id === clientId);

  const master = [...mock.masterClientes]
    .filter((m) => m.clientId === clientId)
    .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)))[0];

  const kpis = master?.kpis ?? {
    esgBonusPct: 0,
    antiguedadYears: 0,
    buroScore: 0,
    flujoEfectivoMensual: 0,
    endeudamientoPct: 0,
  };

  const { score, checks } = computeScore(kpis);

  const sector = client?.industry ?? "General";
  const instituciones = (mock.institucionesFinancieras ?? [])
    .filter((i) => i.sectors.includes(sector) || i.sectors.includes("General"))
    .slice(0, 5);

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

      {/* KPIs con bordes de colores */}
      <div className="grid gap-4 md:grid-cols-4">

        <Card className="rounded-3xl bg-white shadow-sm border border-zinc-200/60 border-l-4 border-l-emerald-300">
          <CardHeader className="pb-1">
            <CardTitle className="text-xs text-zinc-500">ESG Bonus</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{kpis.esgBonusPct}%</div>
          </CardContent>
        </Card>

        <Card className="rounded-3xl bg-white shadow-sm border border-zinc-200/60 border-l-4 border-l-amber-300">
          <CardHeader className="pb-1">
            <CardTitle className="text-xs text-zinc-500">Antigüedad</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{kpis.antiguedadYears}</div>
          </CardContent>
        </Card>

        <Card className="rounded-3xl bg-white shadow-sm border border-zinc-200/60 border-l-4 border-l-sky-300">
          <CardHeader className="pb-1">
            <CardTitle className="text-xs text-zinc-500">Buró</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{kpis.buroScore}</div>
          </CardContent>
        </Card>

        <Card className="rounded-3xl bg-white shadow-sm border border-zinc-200/60 border-l-4 border-l-rose-300">
          <CardHeader className="pb-1">
            <CardTitle className="text-xs text-zinc-500">Endeudamiento</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{kpis.endeudamientoPct}%</div>
          </CardContent>
        </Card>

      </div>

      {/* Gráfica + Checklist */}
      <div className="mt-6 grid gap-4 md:grid-cols-3">

        {/* SIN borde, solo sombra premium */}
        <Card className="rounded-3xl border-0 bg-white shadow-[0_20px_60px_rgba(2,132,199,0.10)] md:col-span-2">
          <CardHeader>
            <CardTitle className="text-sm">
              {client?.name} — Score
            </CardTitle>
          </CardHeader>

          <CardContent className="grid md:grid-cols-2 gap-6 items-center">
            <div className="flex justify-center">
              <Donut value={score} />
            </div>

            <div className="space-y-4">

              <div className="rounded-2xl border border-zinc-200/70 bg-white p-4">
                <div className="text-sm font-medium mb-3">Checklist</div>
                {checks.map((c) => (
                  <div key={c.label} className="flex justify-between items-center mb-2">
                    <span className="text-sm text-zinc-700">{c.label}</span>
                    <span
                      className={`px-3 py-1 rounded-full text-xs border ${
                        c.ok
                          ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                          : "border-rose-200 bg-rose-50 text-rose-700"
                      }`}
                    >
                      {c.ok ? "✓" : "✕"}
                    </span>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-zinc-200/70 bg-white p-4">
                <div className="flex justify-between text-sm mb-2">
                  <span>Progreso</span>
                  <span>{score}%</span>
                </div>
                <Progress value={score} />
              </div>

            </div>
          </CardContent>
        </Card>

        {/* Instituciones */}
        <Card className="rounded-3xl border border-zinc-200/60 bg-white shadow-sm border-l-4 border-l-sky-300">
          <CardHeader>
            <CardTitle className="text-sm">Top 5 instituciones — {sector}</CardTitle>
          </CardHeader>

          <CardContent className="space-y-3">
            {instituciones.map((i, idx) => (
              <div
                key={i.id}
                className="rounded-2xl border border-zinc-200/70 bg-white p-4 flex justify-between"
              >
                <div>
                  <div className="font-semibold text-sm">
                    {idx + 1}. {i.name}
                  </div>
                  <div className="text-sm text-zinc-500">{i.reason}</div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-full bg-white text-black border-zinc-200 hover:bg-zinc-50"
                >
                  Ver
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

      </div>
    </AppShell>
  );
}