import express, { Request, Response } from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = Number(process.env.PORT) || 5000;
const hasOpenAIKey = Boolean(process.env.OPENAI_API_KEY);

const openai = hasOpenAIKey
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

type Cliente = {
  id: string;
  nombre: string;
  sector: string;
  ciudad: string;
  historial_crediticio: string;
  estatus_actual: string;
};

type Credito = {
  id: string;
  cliente: string;
  institucion: string;
  monto: number;
  estatus: "Aprobado" | "Rechazado";
  fecha: string;
  tipo: string;
  motivo: string;
};

type Institucion = {
  nombre: string;
  sectores: string[];
  ticket_min: number;
  ticket_max: number;
  fortalezas: string[];
};

type EvaluacionIntegral = {
  cliente: string;
  fecha_evaluacion: string;
  score: number;
  clasificacion: string;
  riesgo: string;
  buro: string;
  garantia_cobertura_pct: number;
  esg: string;
  resumen: string;
  fortalezas: string[];
  debilidades: string[];
  indicadores: {
    dscr: number;
    ccf: number;
    razon_circulante: number;
    roa_pct: number;
    deuda_activo_pct: number;
    roe_pct: number;
  };
  scoring: {
    aspectos_financieros: {
      ponderacion_pct: number;
      evaluacion: string;
      puntaje: string;
    };
    buro_credito: {
      ponderacion_pct: number;
      evaluacion: string;
      puntaje: string;
    };
    desempeno_negocio_esg: {
      ponderacion_pct: number;
      evaluacion: string;
      puntaje: string;
    };
    garantias: {
      ponderacion_pct: number;
      evaluacion: string;
      puntaje: string;
    };
    cuestiones_legales_fiscales: {
      ponderacion_pct: number;
      evaluacion: string;
      puntaje: string;
    };
  };
  covenants: {
    nombre: string;
    condicion: string;
  }[];
};

type ResultCard = {
  title: string;
  subtitle: string;
  detail: string;
  status: "approved" | "rejected" | "info";
};

type ChatRequestBody = {
  message?: string;
};

// =========================
// MOCK DATA
// =========================

const clientes: Cliente[] = [
  {
    id: "c1",
    nombre: "Petreos y Asfaltos SA de CV",
    sector: "Infraestructura",
    ciudad: "Monterrey",
    historial_crediticio: "Bueno",
    estatus_actual: "Activo",
  },
  {
    id: "c2",
    nombre: "AgroNova del Norte",
    sector: "Agroindustria",
    ciudad: "Hermosillo",
    historial_crediticio: "Regular",
    estatus_actual: "Activo",
  },
  {
    id: "c3",
    nombre: "Logistica Delta",
    sector: "Logistica",
    ciudad: "Guadalajara",
    historial_crediticio: "Excelente",
    estatus_actual: "Activo",
  },
];

const creditos: Credito[] = [
  {
    id: "cr1",
    cliente: "Petreos y Asfaltos SA de CV",
    institucion: "BBVA",
    monto: 4500000,
    estatus: "Aprobado",
    fecha: "2025-01-14",
    tipo: "Capital de trabajo",
    motivo: "Buen flujo de efectivo y garantías suficientes",
  },
  {
    id: "cr2",
    cliente: "Petreos y Asfaltos SA de CV",
    institucion: "Santander",
    monto: 2200000,
    estatus: "Rechazado",
    fecha: "2024-05-09",
    tipo: "Expansión",
    motivo: "Apalancamiento alto",
  },
  {
    id: "cr3",
    cliente: "Logistica Delta",
    institucion: "HSBC",
    monto: 8900000,
    estatus: "Aprobado",
    fecha: "2024-11-28",
    tipo: "Infraestructura",
    motivo: "Excelente historial y capacidad de pago",
  },
  {
    id: "cr4",
    cliente: "AgroNova del Norte",
    institucion: "Banorte",
    monto: 1200000,
    estatus: "Rechazado",
    fecha: "2025-03-11",
    tipo: "Capital de trabajo",
    motivo: "Historial crediticio insuficiente",
  },
];

const instituciones: Institucion[] = [
  {
    nombre: "BBVA",
    sectores: ["Infraestructura", "Logistica", "Manufactura"],
    ticket_min: 1000000,
    ticket_max: 10000000,
    fortalezas: ["capital de trabajo", "expansión", "pymes"],
  },
  {
    nombre: "Santander",
    sectores: ["Manufactura", "Servicios", "Infraestructura"],
    ticket_min: 2000000,
    ticket_max: 15000000,
    fortalezas: ["expansión", "leasing", "empresas medianas"],
  },
  {
    nombre: "HSBC",
    sectores: ["Logistica", "Infraestructura"],
    ticket_min: 3000000,
    ticket_max: 20000000,
    fortalezas: ["infraestructura", "internacional", "grandes empresas"],
  },
  {
    nombre: "Banorte",
    sectores: ["Agroindustria", "Manufactura", "Comercio"],
    ticket_min: 500000,
    ticket_max: 5000000,
    fortalezas: ["capital de trabajo", "regional", "agro"],
  },
];

const evaluacionesIntegrales: EvaluacionIntegral[] = [
  {
    cliente: "Petreos y Asfaltos SA de CV",
    fecha_evaluacion: "2026-03-10",
    score: 69,
    clasificacion: "Gama",
    riesgo: "Riesgo Alto",
    buro: "A1",
    garantia_cobertura_pct: 81,
    esg: "Sin reporte",
    resumen:
      "La empresa obtuvo un score de 69 puntos, clasificándose como Gama (Riesgo Alto). La evaluación se ve afectada por una tendencia negativa en rentabilidad, incremento en apalancamiento y debilitamiento en la generación de flujo. Sin embargo, cuenta con fortalezas relevantes como buró A1, garantía del 81%, contrato vigente con la SCT y situación legal y fiscal en orden.",
    fortalezas: [
      "Buró de crédito A1",
      "Garantía del 81% sobre el monto solicitado",
      "Contrato vigente con la SCT por $745 millones",
      "Situación legal y fiscal en orden",
    ],
    debilidades: [
      "Tendencia bajista en rentabilidad",
      "ROA y ROE a la baja",
      "Mayor nivel de apalancamiento",
      "Sin reporte ESG",
      "Faltan documentos",
    ],
    indicadores: {
      dscr: 1.59,
      ccf: 1.29,
      razon_circulante: 1.81,
      roa_pct: 3.4,
      deuda_activo_pct: 65,
      roe_pct: 9.9,
    },
    scoring: {
      aspectos_financieros: {
        ponderacion_pct: 50,
        evaluacion: "Tendencia bajista",
        puntaje: "27/50",
      },
      buro_credito: {
        ponderacion_pct: 20,
        evaluacion: "A1",
        puntaje: "20/20",
      },
      desempeno_negocio_esg: {
        ponderacion_pct: 12,
        evaluacion: "Faltan documentos",
        puntaje: "6/12",
      },
      garantias: {
        ponderacion_pct: 10,
        evaluacion: "81% de cobertura",
        puntaje: "8/10",
      },
      cuestiones_legales_fiscales: {
        ponderacion_pct: 8,
        evaluacion: "Todo en orden",
        puntaje: "8/8",
      },
    },
    covenants: [
      {
        nombre: "Cobertura de deuda (DSCR)",
        condicion: "Mantener un DSCR igual o superior a 2.0x",
      },
      {
        nombre: "Razón circulante",
        condicion: "Mantener una razón circulante mínima de 2.0",
      },
      {
        nombre: "Apalancamiento",
        condicion:
          "Mantener Deuda/Activo no mayor al 60% o deuda/capital no superior a 1.0",
      },
      {
        nombre: "ROA",
        condicion: "Mantener un ROA mínimo de 5%",
      },
      {
        nombre: "ROE",
        condicion: "Mantener un ROE mínimo de 12%",
      },
      {
        nombre: "Garantía",
        condicion:
          "Mantener una cobertura de garantía no inferior al 150% del saldo insoluto",
      },
    ],
  },
];

// =========================
// HELPERS
// =========================

function normalizeText(text = ""): string {
  return text.toLowerCase().trim();
}

function findClienteByName(message: string): Cliente | undefined {
  const msg = normalizeText(message);
  return clientes.find((c) => msg.includes(c.nombre.toLowerCase()));
}

function buildContext() {
  return {
    clientes,
    creditos,
    instituciones,
    evaluacionesIntegrales,
  };
}

function getStructuredResults(message: string): ResultCard[] {
  const msg = normalizeText(message);
  const cliente = findClienteByName(message);
  const evaluacion = cliente
    ? evaluacionesIntegrales.find((e) => e.cliente === cliente.nombre)
    : undefined;

  if (cliente && evaluacion) {
    if (msg.includes("covenant")) {
      return evaluacion.covenants.map((c) => ({
        title: c.nombre,
        subtitle: cliente.nombre,
        detail: c.condicion,
        status: "info",
      }));
    }

    if (msg.includes("fortaleza")) {
      return evaluacion.fortalezas.map((f) => ({
        title: `Fortaleza · ${cliente.nombre}`,
        subtitle: `Score ${evaluacion.score} · ${evaluacion.riesgo}`,
        detail: f,
        status: "approved",
      }));
    }

    if (
      msg.includes("debilidad") ||
      msg.includes("problema") ||
      (msg.includes("riesgo") && !msg.includes("score"))
    ) {
      return evaluacion.debilidades.map((d) => ({
        title: `Riesgo detectado · ${cliente.nombre}`,
        subtitle: `Score ${evaluacion.score} · ${evaluacion.clasificacion}`,
        detail: d,
        status: "rejected",
      }));
    }

    if (
      msg.includes("indicador") ||
      msg.includes("dscr") ||
      msg.includes("roa") ||
      msg.includes("roe") ||
      msg.includes("deuda") ||
      msg.includes("liquidez")
    ) {
      return [
        {
          title: "DSCR",
          subtitle: cliente.nombre,
          detail: `${evaluacion.indicadores.dscr}x`,
          status: "info",
        },
        {
          title: "CCF",
          subtitle: cliente.nombre,
          detail: `${evaluacion.indicadores.ccf}`,
          status: "info",
        },
        {
          title: "Razón circulante",
          subtitle: cliente.nombre,
          detail: `${evaluacion.indicadores.razon_circulante}`,
          status: "info",
        },
        {
          title: "ROA",
          subtitle: cliente.nombre,
          detail: `${evaluacion.indicadores.roa_pct}%`,
          status: "info",
        },
        {
          title: "ROE",
          subtitle: cliente.nombre,
          detail: `${evaluacion.indicadores.roe_pct}%`,
          status: "info",
        },
        {
          title: "Deuda / Activo",
          subtitle: cliente.nombre,
          detail: `${evaluacion.indicadores.deuda_activo_pct}%`,
          status: "info",
        },
      ];
    }

    if (msg.includes("score") || msg.includes("clasific") || msg.includes("buro")) {
      return [
        {
          title: `Evaluación integral · ${cliente.nombre}`,
          subtitle: `Fecha: ${evaluacion.fecha_evaluacion}`,
          detail: `Score: ${evaluacion.score} · Clasificación: ${evaluacion.clasificacion} · Riesgo: ${evaluacion.riesgo} · Buró: ${evaluacion.buro}`,
          status: "info",
        },
      ];
    }
  }

  if (msg.includes("rechaz")) {
    return creditos
      .filter((c) => c.estatus === "Rechazado")
      .map((c) => ({
        title: `Crédito rechazado · ${c.cliente}`,
        subtitle: `${c.institucion} · ${c.fecha}`,
        detail: `Monto: $${c.monto.toLocaleString()} · Motivo: ${c.motivo}`,
        status: "rejected",
      }));
  }

  if (msg.includes("aprobad")) {
    return creditos
      .filter((c) => c.estatus === "Aprobado")
      .map((c) => ({
        title: `Crédito aprobado · ${c.cliente}`,
        subtitle: `${c.institucion} · ${c.fecha}`,
        detail: `Monto: $${c.monto.toLocaleString()} · Tipo: ${c.tipo}`,
        status: "approved",
      }));
  }

  if (
    msg.includes("instituci") ||
    msg.includes("match") ||
    msg.includes("sector")
  ) {
    return instituciones.slice(0, 3).map((i) => ({
      title: i.nombre,
      subtitle: `Sectores: ${i.sectores.join(", ")}`,
      detail: `Ticket: $${i.ticket_min.toLocaleString()} - $${i.ticket_max.toLocaleString()} · Fortalezas: ${i.fortalezas.join(", ")}`,
      status: "info",
    }));
  }

  return [];
}

function localRuleBasedAnswer(message: string): string {
  const msg = normalizeText(message);
  const cliente = findClienteByName(message);
  const evaluacion = cliente
    ? evaluacionesIntegrales.find((e) => e.cliente === cliente.nombre)
    : undefined;

  if (cliente && evaluacion) {
    if (
      msg.includes("score") ||
      msg.includes("riesgo") ||
      msg.includes("clasific") ||
      msg.includes("buro")
    ) {
      return [
        `Cliente: ${cliente.nombre}`,
        `Score: ${evaluacion.score}`,
        `Clasificación: ${evaluacion.clasificacion}`,
        `Riesgo: ${evaluacion.riesgo}`,
        `Buró: ${evaluacion.buro}`,
        `Garantía: ${evaluacion.garantia_cobertura_pct}%`,
        `ESG: ${evaluacion.esg}`,
      ].join("\n");
    }

    if (
      msg.includes("indicador") ||
      msg.includes("dscr") ||
      msg.includes("ccf") ||
      msg.includes("roa") ||
      msg.includes("roe") ||
      msg.includes("deuda") ||
      msg.includes("liquidez") ||
      msg.includes("razón circulante")
    ) {
      return [
        `Indicadores de ${cliente.nombre}:`,
        `- DSCR: ${evaluacion.indicadores.dscr}x`,
        `- CCF: ${evaluacion.indicadores.ccf}`,
        `- Razón circulante: ${evaluacion.indicadores.razon_circulante}`,
        `- ROA: ${evaluacion.indicadores.roa_pct}%`,
        `- Deuda/Activo: ${evaluacion.indicadores.deuda_activo_pct}%`,
        `- ROE: ${evaluacion.indicadores.roe_pct}%`,
      ].join("\n");
    }

    if (msg.includes("fortaleza")) {
      return [
        `Fortalezas de ${cliente.nombre}:`,
        ...evaluacion.fortalezas.map((f) => `- ${f}`),
      ].join("\n");
    }

    if (
      msg.includes("debilidad") ||
      msg.includes("problema") ||
      msg.includes("hallazgo")
    ) {
      return [
        `Debilidades de ${cliente.nombre}:`,
        ...evaluacion.debilidades.map((d) => `- ${d}`),
      ].join("\n");
    }

    if (msg.includes("covenant")) {
      return [
        `Covenants propuestos para ${cliente.nombre}:`,
        ...evaluacion.covenants.map(
          (c, i) => `${i + 1}. ${c.nombre}: ${c.condicion}`
        ),
      ].join("\n");
    }

    if (
      msg.includes("resumen") ||
      msg.includes("evaluación") ||
      msg.includes("reporte")
    ) {
      return [
        `Resumen de evaluación de ${cliente.nombre}:`,
        evaluacion.resumen,
      ].join("\n");
    }

    if (msg.includes("scoring") || msg.includes("puntaje")) {
      return [
        `Desglose de scoring de ${cliente.nombre}:`,
        `- Aspectos financieros (${evaluacion.scoring.aspectos_financieros.ponderacion_pct}%): ${evaluacion.scoring.aspectos_financieros.evaluacion} · ${evaluacion.scoring.aspectos_financieros.puntaje}`,
        `- Buró de crédito (${evaluacion.scoring.buro_credito.ponderacion_pct}%): ${evaluacion.scoring.buro_credito.evaluacion} · ${evaluacion.scoring.buro_credito.puntaje}`,
        `- Desempeño del negocio / ESG (${evaluacion.scoring.desempeno_negocio_esg.ponderacion_pct}%): ${evaluacion.scoring.desempeno_negocio_esg.evaluacion} · ${evaluacion.scoring.desempeno_negocio_esg.puntaje}`,
        `- Garantías (${evaluacion.scoring.garantias.ponderacion_pct}%): ${evaluacion.scoring.garantias.evaluacion} · ${evaluacion.scoring.garantias.puntaje}`,
        `- Cuestiones legales y fiscales (${evaluacion.scoring.cuestiones_legales_fiscales.ponderacion_pct}%): ${evaluacion.scoring.cuestiones_legales_fiscales.evaluacion} · ${evaluacion.scoring.cuestiones_legales_fiscales.puntaje}`,
      ].join("\n");
    }

    const creditosCliente = creditos.filter((c) => c.cliente === cliente.nombre);
    const aprobados = creditosCliente.filter(
      (c) => c.estatus === "Aprobado"
    ).length;
    const rechazados = creditosCliente.filter(
      (c) => c.estatus === "Rechazado"
    ).length;

    return [
      `Cliente: ${cliente.nombre}`,
      `Sector: ${cliente.sector}`,
      `Ciudad: ${cliente.ciudad}`,
      `Historial crediticio: ${cliente.historial_crediticio}`,
      `Estatus actual: ${cliente.estatus_actual}`,
      `Score: ${evaluacion.score}`,
      `Clasificación: ${evaluacion.clasificacion}`,
      `Riesgo: ${evaluacion.riesgo}`,
      `Créditos aprobados: ${aprobados}`,
      `Créditos rechazados: ${rechazados}`,
    ].join("\n");
  }

  if (cliente && !evaluacion) {
    const creditosCliente = creditos.filter((c) => c.cliente === cliente.nombre);
    const aprobados = creditosCliente.filter(
      (c) => c.estatus === "Aprobado"
    ).length;
    const rechazados = creditosCliente.filter(
      (c) => c.estatus === "Rechazado"
    ).length;

    return [
      `Cliente: ${cliente.nombre}`,
      `Sector: ${cliente.sector}`,
      `Ciudad: ${cliente.ciudad}`,
      `Historial crediticio: ${cliente.historial_crediticio}`,
      `Estatus actual: ${cliente.estatus_actual}`,
      `Créditos aprobados: ${aprobados}`,
      `Créditos rechazados: ${rechazados}`,
      `No hay evaluación integral mock cargada para este cliente.`,
    ].join("\n");
  }

  if (msg.includes("rechaz")) {
    const rechazados = creditos.filter((c) => c.estatus === "Rechazado");
    if (!rechazados.length) return "No hay créditos rechazados en la base mock.";

    return [
      "Créditos rechazados:",
      ...rechazados.map(
        (c) =>
          `- ${c.cliente}: $${c.monto.toLocaleString()} con ${c.institucion} (${c.fecha}). Motivo: ${c.motivo}`
      ),
    ].join("\n");
  }

  if (msg.includes("aprobad")) {
    const aprobados = creditos.filter((c) => c.estatus === "Aprobado");
    if (!aprobados.length) return "No hay créditos aprobados en la base mock.";

    return [
      "Créditos aprobados:",
      ...aprobados.map(
        (c) =>
          `- ${c.cliente}: $${c.monto.toLocaleString()} con ${c.institucion} (${c.fecha}).`
      ),
    ].join("\n");
  }

  if (
    msg.includes("match") ||
    msg.includes("sector") ||
    msg.includes("instituci")
  ) {
    return [
      "Instituciones con mejor match histórico:",
      ...instituciones.map(
        (i) =>
          `- ${i.nombre}: sectores ${i.sectores.join(", ")} · ticket $${i.ticket_min.toLocaleString()}-$${i.ticket_max.toLocaleString()}`
      ),
    ].join("\n");
  }

  if (msg.includes("cliente")) {
    return `Clientes disponibles: ${clientes.map((c) => c.nombre).join(", ")}`;
  }

  return (
    "Solo puedo responder con la información mock disponible sobre clientes, créditos, instituciones y evaluaciones integrales. " +
    "Prueba preguntas como: 'qué créditos rechazados hay', 'mejor match por sector infraestructura', " +
    "'dame el historial de Petreos y Asfaltos SA de CV', 'cuál es el score de Petreos', " +
    "'qué covenants tiene Petreos' o 'dame los indicadores de Petreos'."
  );
}

async function askOpenAI(message: string): Promise<string> {
  if (!openai) {
    return localRuleBasedAnswer(message);
  }

  const context = buildContext();

  const systemPrompt = `
Eres un asistente estratégico de análisis financiero.

Reglas:
- Solo puedes responder con la información proporcionada en el contexto.
- No inventes datos.
- Cuando te pidan explicación da una línea de explicación basándote en los datos números mostrados. 
- Si la información no está disponible, responde:
  "No tengo información suficiente en la base de datos."
- Puedes analizar:
  - clientes
  - créditos aprobados
  - créditos rechazados
  - instituciones financieras
  - mejor match por sector
  - evaluaciones integrales
  - score, clasificación y riesgo
  - indicadores financieros
  - fortalezas, debilidades y covenants
- Responde en español.
- Sé claro, útil y ejecutivo.
`;

  const userPrompt = `
BASE DE DATOS:
${JSON.stringify(context, null, 2)}

PREGUNTA:
${message}
`;

  const response = await openai.responses.create({
    model: "gpt-4.1-mini",
    input: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ],
  });

  return response.output_text;
}

// =========================
// ROUTES
// =========================

app.get("/", (_req: Request, res: Response) => {
  res.json({
    message: "Chat estratégico backend con Express + TypeScript",
    endpoints: [
      "GET /health",
      "GET /clientes",
      "GET /creditos",
      "GET /instituciones",
      "GET /evaluaciones",
      "POST /chat",
    ],
  });
});

app.get("/health", (_req: Request, res: Response) => {
  res.json({
    status: "ok",
    openai_key_loaded: hasOpenAIKey,
  });
});

app.get("/clientes", (_req: Request, res: Response) => {
  res.json(clientes);
});

app.get("/creditos", (_req: Request, res: Response) => {
  res.json(creditos);
});

app.get("/instituciones", (_req: Request, res: Response) => {
  res.json(instituciones);
});

app.get("/evaluaciones", (_req: Request, res: Response) => {
  res.json(evaluacionesIntegrales);
});

app.post(
  "/chat",
  async (req: Request<{}, {}, ChatRequestBody>, res: Response) => {
    const message = (req.body?.message || "").trim();

    if (!message) {
      return res.status(400).json({ error: "message requerido" });
    }

    try {
      let answer: string;

      if (hasOpenAIKey) {
        try {
          answer = await askOpenAI(message);
        } catch (err) {
          const errorMessage =
            err instanceof Error ? err.message : "Error desconocido";
          console.error("Fallo OpenAI, usando fallback local:", errorMessage);
          answer = localRuleBasedAnswer(message);
        }
      } else {
        answer = localRuleBasedAnswer(message);
      }

      const results = getStructuredResults(message);

      return res.json({
        question: message,
        answer,
        results,
        source: hasOpenAIKey ? "openai_or_fallback" : "local_rules",
      });
    } catch (error) {
      const details =
        error instanceof Error ? error.message : "Error desconocido";

      return res.status(500).json({
        error: "No se pudo procesar la consulta",
        details,
      });
    }
  }
);

app.listen(PORT, () => {
  console.log(`Server corriendo en http://localhost:${PORT}`);
});