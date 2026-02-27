import React from "react";
import { Link } from "react-router-dom";
import { Plus, Search, Users } from "lucide-react";
import AppShell from "../layout/AppShell";
import PageHeader from "../layout/PageHeader";
import { mock } from "../data/mock";

import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Badge } from "../components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";

type ResultadoCliente =
  | "Exitoso"
  | "Declinado"
  | "Autorizado sin operar"
  | "Rechazado por el cliente";

function resultadoVariant(r: ResultadoCliente) {
  if (r === "Exitoso") return "default";
  if (r === "Declinado" || r === "Rechazado por el cliente") return "destructive";
  return "secondary";
}

function cn(...classes: Array<string | false | undefined | null>) {
  return classes.filter(Boolean).join(" ");
}

export default function ClientesPage() {
  const [query, setQuery] = React.useState("");

  const filtered = mock.clients.filter((c) => {
    const q = query.toLowerCase();
    return (
      c.name.toLowerCase().includes(q) ||
      (c.email ?? "").toLowerCase().includes(q) ||
      (c.phone ?? "").toLowerCase().includes(q) ||
      (c.industry ?? "").toLowerCase().includes(q)
    );
  });

  return (
    <AppShell>
      <PageHeader
        title=""
        subtitle=""
        actions={
          <Dialog>
            <DialogTrigger asChild>
  <Button
    variant="outline"
    className="rounded-2xl bg-white text-black border border-zinc-200 hover:bg-zinc-50"
  >
    <Plus className="mr-2 h-4 w-4" />
    Nuevo cliente
  </Button>
</DialogTrigger>

            <DialogContent className="sm:max-w-lg">
              <DialogHeader>
                <DialogTitle>Crear cliente</DialogTitle>
              </DialogHeader>

              <div className="grid gap-4 py-2">
                <div className="grid gap-2">
                  <Label>Nombre</Label>
                  <Input placeholder="Ej. Comercial ABC" />
                </div>

                <div className="grid gap-2">
                  <Label>Sector / Industria</Label>
                  <Input placeholder="Ej. Retail, Construcción, Servicios…" />
                </div>

                <div className="grid gap-2">
                  <Label>Email</Label>
                  <Input placeholder="correo@dominio.com" />
                </div>

                <div className="grid gap-2">
                  <Label>Teléfono</Label>
                  <Input placeholder="+52 …" />
                </div>

                <div className="grid gap-2">
                  <Label>Resultado</Label>
                  <Select defaultValue="Exitoso">
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Exitoso">Exitoso</SelectItem>
                      <SelectItem value="Declinado">Declinado</SelectItem>
                      <SelectItem value="Autorizado sin operar">
                        Autorizado sin operar
                      </SelectItem>
                      <SelectItem value="Rechazado por el cliente">
                        Rechazado por el cliente
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid gap-2">
                  <Label>Última actualización</Label>
                  <Input placeholder="YYYY-MM-DD" />
                </div>
              </div>

              <DialogFooter>
                <Button variant="outline" className="rounded-2xl">
                  Cancelar
                </Button>
                <Button className="rounded-2xl">Guardar</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        }
      />

      {/* ✅ Card principal con acento azul */}
      <Card
        className={cn(
          "rounded-3xl border border-zinc-200/70 bg-white shadow-sm",
          "border-l-4 border-l-sky-300"
        )}
      >
        <CardHeader className="space-y-3 pb-4">
          <div className="flex items-center justify-between gap-3">
            {/* ✅ “4 de 4 clientes” azul pastel */}
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-200/70 bg-sky-50/60 px-3 py-1 text-xs text-sky-700">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-white/70 ring-1 ring-sky-200/60">
                <Users className="h-3.5 w-3.5 text-sky-600" />
              </span>
              {filtered.length} de {mock.clients.length} clientes
            </div>
          </div>

          {/* ✅ Buscador con focus azul */}
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-zinc-400" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className={cn(
                "pl-9 rounded-2xl",
                "border-zinc-200/70 bg-zinc-50/60",
                "focus-visible:ring-sky-200"
              )}
              placeholder="Buscar cliente, industria, correo…"
            />
          </div>
        </CardHeader>

        {/* ✅ Fondo azul muy sutil */}
        <CardContent className="bg-gradient-to-br from-sky-50/40 to-white rounded-b-3xl">
          <Table>
            <TableHeader>
              {/* ✅ header con detalle azul suave */}
              <TableRow className="border-b border-sky-200/60 bg-sky-50/30">
                <TableHead>Nombre</TableHead>
                <TableHead>Sector / Industria</TableHead>
                <TableHead>Contacto</TableHead>
                <TableHead>Resultado</TableHead>
                <TableHead>Última actualización</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {filtered.map((c) => (
                <TableRow
                  key={c.id}
                  className="border-b border-zinc-200/50 hover:bg-sky-50/30"
                >
                  <TableCell className="font-medium text-zinc-900">
                    {c.name}
                  </TableCell>

                  <TableCell className="text-sm text-muted-foreground">
                    {c.industry || "—"}
                  </TableCell>

                  <TableCell>
                    <div className="text-sm text-zinc-900">{c.email}</div>
                    <div className="text-xs text-muted-foreground">{c.phone}</div>
                  </TableCell>

                  <TableCell>
                    <Badge
                      className="rounded-full"
                      variant={resultadoVariant(c.resultado as ResultadoCliente) as any}
                    >
                      {c.resultado}
                    </Badge>
                  </TableCell>

                  <TableCell className="text-sm text-muted-foreground">
                    {c.updatedAt || "—"}
                  </TableCell>

                  <TableCell className="text-right">
                    <Button
                      variant="outline"
                      size="sm"
                      asChild
                      className="rounded-full border-zinc-200/70"
                    >
                      <Link to={`/clientes/${c.id}`}>Ver</Link>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}

              {filtered.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="py-10 text-center text-sm text-zinc-500"
                  >
                    No hay resultados para “{query}”.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </AppShell>
  );
}