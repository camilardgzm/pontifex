export type Role = "Administrador" | "ejecutivo" | "viewer";

export type ResultadoCliente =
  | "Exitoso"
  | "Declinado"
  | "Autorizado sin operar"
  | "Rechazado por el cliente";

export type Client = {
  id: string;
  name: string;
  email?: string;
  phone?: string;

  // Nuevo
  industry?: string;
  resultado?: ResultadoCliente;
  updatedAt?: string;
};

export type DocumentItem = {
  id: string;
  clientId: string;
  name: string;
  type: "PDF" | "Imagen";
  uploadedAt: string;
  status: "Subido" | "Procesando" | "Procesado" | "Error";
};

export type MasterEstado = "listo" | "error";

export type MasterClienteKpis = {
  esgBonusPct: number; // 0–30 (ej)
  antiguedadYears: number; // 0–20
  buroScore: number; // 300–850
  flujoEfectivoMensual: number; // 0–200000 (ej)
  endeudamientoPct: number; // 0–100 (menor mejor)
};

export type MasterCliente = {
  id: string;
  clientId: string;
  createdAt: string;
  updatedAt?: string;

  descripcion: string;
  estado: MasterEstado;

  outputName?: string;

  // Nuevo para la pantalla KPIs/Score
  kpis?: MasterClienteKpis;
};

export type ApplicationResult =
  | "Exitoso"
  | "Declinado"
  | "Autorizado sin operar"
  | "Rechazado por el cliente";

export type Application = {
  id: string;
  clientId: string;
  institution: string;
  amount: string;
  result: ApplicationResult;
  date: string;
  notes?: string;
};

export type InstitucionFinanciera = {
  id: string;
  name: string;
  sectors: string[]; // industrias compatibles
  reason: string; // por qué se recomienda
};