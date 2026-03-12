import type {
  Application,
  Client,
  DocumentItem,
  MasterCliente,
  Role,
  InstitucionFinanciera,
} from "./types";

export const mock = {
  me: { name: "Camila", role: "Administrador" as Role },

  clients: [
    {
      id: "c1",
      name: "Petreos y Asfaltos",
      email: "petreos_y_asfaltos@gmail.com",
      phone: "+52 662 000 0000",
      industry: "Construcción",
      resultado: "Declinado",
      updatedAt: "2026-02-26",
    },
    {
      id: "c2",
      name: "Comercial ABC",
      email: "admin@abc.com",
      phone: "+52 662 111 1111",
      industry: "Retail",
      resultado: "Autorizado sin operar",
      updatedAt: "2026-02-20",
    },
    {
      id: "c3",
      name: "Constructora Luna",
      email: "info@luna.mx",
      phone: "+52 662 222 2222",
      industry: "Construcción",
      resultado: "Exitoso",
      updatedAt: "2026-02-15",
    },
    {
      id: "c4",
      name: "Servicios Delta",
      email: "contacto@delta.mx",
      phone: "+52 662 333 3333",
      industry: "Logística",
      resultado: "Rechazado por el cliente",
      updatedAt: "2026-02-10",
    },
  ] satisfies Client[],

  documents: [
    {
      id: "d1",
      clientId: "c1",
      name: "EstadoCuenta_BBVA_Ene.pdf",
      type: "PDF",
      uploadedAt: "2026-02-10",
      status: "Procesado",
    },
    {
      id: "d2",
      clientId: "c1",
      name: "Nomina_Feb.pdf",
      type: "PDF",
      uploadedAt: "2026-02-20",
      status: "Subido",
    },
  ] satisfies DocumentItem[],

  masterClientes: [
    {
      id: "mc1",
      clientId: "c1",
      createdAt: "2026-02-20 10:21",
      updatedAt: "2026-02-20 10:35",
      descripcion: "Informe Integral consolidado Febrero • Grupo Rivera",
      estado: "listo",
      outputName: "Master_Rivera_Feb.xlsx",
      kpis: {
        esgBonusPct: 18,
        antiguedadYears: 8,
        buroScore: 710,
        flujoEfectivoMensual: 85000,
        endeudamientoPct: 42,
      },
    },
    {
      id: "mc2",
      clientId: "c2",
      createdAt: "2026-02-22 14:02",
      updatedAt: "2026-02-22 14:05",
      descripcion: "Master consolidado Febrero • Comercial ABC",
      estado: "error",
      kpis: {
        esgBonusPct: 6,
        antiguedadYears: 2,
        buroScore: 610,
        flujoEfectivoMensual: 22000,
        endeudamientoPct: 68,
      },
    },
  ] satisfies MasterCliente[],

  institucionesFinancieras: [
    {
      id: "i1",
      name: "Banco Aurora",
      sectors: ["Servicios financieros", "General"],
      reason: "Productos alineados a negocios con historial bancario y flujo estable.",
    },
    {
      id: "i2",
      name: "Financiera Nexo",
      sectors: ["Retail", "General"],
      reason: "Enfoque en capital de trabajo y rotación de inventario.",
    },
    {
      id: "i3",
      name: "Crédito Horizonte",
      sectors: ["Construcción", "General"],
      reason: "Modelos de evaluación por proyectos y anticipo de estimaciones.",
    },
    {
      id: "i4",
      name: "LogiCapital",
      sectors: ["Logística", "General"],
      reason: "Líneas para flotilla, combustible y factoraje de rutas.",
    },
    {
      id: "i5",
      name: "Banco Prisma",
      sectors: ["General"],
      reason: "Buen match para perfiles mixtos y consolidación de deuda.",
    },
    {
      id: "i6",
      name: "Fintech Atlas",
      sectors: ["Retail", "Servicios financieros", "General"],
      reason: "Procesos rápidos; recomienda según KPIs y comportamiento operativo.",
    },
  ] satisfies InstitucionFinanciera[],

  applications: [
    {
      id: "a1",
      clientId: "c1",
      institution: "Banco X",
      amount: "$250,000",
      result: "Exitoso",
      date: "2026-02-18",
      notes: "Aprobado sin cambios.",
    },
    {
      id: "a2",
      clientId: "c1",
      institution: "Banco Y",
      amount: "$120,000",
      result: "Declinado",
      date: "2026-02-05",
    },
  ] satisfies Application[],
};