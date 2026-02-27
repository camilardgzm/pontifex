import React from "react";
import { Plus, Upload, FileText, StickyNote } from "lucide-react";
import AppShell from "../layout/AppShell";
import PageHeader from "../layout/PageHeader";
import { mock } from "../data/mock";

import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Separator } from "../components/ui/separator";
import { Textarea } from "../components/ui/textarea";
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

function cn(...classes: Array<string | false | undefined | null>) {
  return classes.filter(Boolean).join(" ");
}

export default function DocumentosPage() {
  const [notes, setNotes] = React.useState("");

  const total = mock.documents.length;
  const processed = mock.documents.filter((d) => d.status === "Procesado").length;

  return (
    <AppShell>
      <PageHeader
        title=""
        subtitle=""
        
      />

      {/* CARD PRINCIPAL */}
      <Card className="rounded-3xl border border-zinc-200/70 bg-white shadow-sm border-l-4 border-l-sky-300">
        <CardHeader>
          <CardTitle className="text-base text-zinc-900">
            Lista de documentos
          </CardTitle>
        </CardHeader>

        <CardContent className="bg-gradient-to-br from-sky-50/40 to-white rounded-b-3xl">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-b border-sky-200/60 bg-sky-50/30">
                  <TableHead>Cliente</TableHead>
                  <TableHead>Archivo</TableHead>
                  <TableHead>Fecha</TableHead>
                  <TableHead>Estatus</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {mock.documents.map((d) => {
                  const client = mock.clients.find((c) => c.id === d.clientId);

                  return (
                    <TableRow
                      key={d.id}
                      className="border-b border-zinc-200/50 hover:bg-sky-50/30"
                    >
                      <TableCell className="text-zinc-700">
                        {client?.name ?? d.clientId}
                      </TableCell>
                      <TableCell className="font-medium text-zinc-900">
                        {d.name}
                      </TableCell>
                      <TableCell className="text-zinc-600">
                        {d.uploadedAt}
                      </TableCell>
                      <TableCell>
                        <Badge
                          className="rounded-full"
                          variant={
                            d.status === "Procesado"
                              ? "default"
                              : d.status === "Subido"
                              ? "secondary"
                              : "destructive"
                          }
                        >
                          {d.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>

          <Separator className="my-6" />

          {/* CARDS SECUNDARIAS (sin borde azul, solo sombra azul suave) */}
          <div className="grid gap-4 md:grid-cols-2">
            
            {/* Upload */}
            <Card className="rounded-3xl bg-white shadow-[0_4px_20px_rgba(14,165,233,0.08)] border border-zinc-200/60">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-sm text-zinc-900">
                    Subir Archivos
                  </CardTitle>
                  <div className="mt-1 text-xs text-zinc-500">
                    Selecciona cliente y PDF.
                  </div>
                </div>

                <div className="grid h-9 w-9 place-items-center rounded-2xl bg-sky-50 ring-1 ring-sky-200/60">
                  <Upload className="h-4 w-4 text-sky-600" />
                </div>
              </CardHeader>

              <CardContent className="space-y-3">
                <div className="grid gap-2">
                  <Label>Cliente</Label>
                  <Select defaultValue={mock.clients[0]?.id}>
                    <SelectTrigger className="rounded-2xl">
                      <SelectValue />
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

                <div className="grid gap-2">
                  <Label>Archivo</Label>
                  <Input
                    type="file"
                    accept="application/pdf"
                    className="rounded-2xl border-zinc-200/70 bg-zinc-50/60"
                  />
                </div>

          
              </CardContent>
            </Card>

            {/* Notas */}
            <Card className="rounded-3xl bg-white shadow-[0_4px_20px_rgba(14,165,233,0.08)] border border-zinc-200/60">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-sm text-zinc-900">
                    Notas
                  </CardTitle>
                  <div className="mt-1 text-xs text-zinc-500">
                    Comentarios relacionados.
                  </div>
                </div>

                <div className="grid h-9 w-9 place-items-center rounded-2xl bg-sky-50 ring-1 ring-sky-200/60">
                  <StickyNote className="h-4 w-4 text-sky-600" />
                </div>
              </CardHeader>

              <CardContent>
                <Textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Anota cualquier comentario relacionado con este cliente o los documentos cargados..."
                  className="min-h-[120px] rounded-2xl border-zinc-200/70 bg-zinc-50/60 focus-visible:ring-sky-200"
                />
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>
    </AppShell>
  );
}