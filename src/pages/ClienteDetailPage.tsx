import React from "react";
import { Link, useParams } from "react-router-dom";
import {
  Plus,
  Pencil,
  Trash2,
  Upload,
  CheckSquare,
  FileText,
} from "lucide-react";
import AppShell from "../layout/AppShell";
import PageHeader from "../layout/PageHeader";
import { mock } from "../data/mock";

import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Checkbox } from "../components/ui/checkbox";
import { Label } from "../components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../components/ui/dialog";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";

type ChecklistItem = {
  id: string;
  label: string;
  notes?: string;
  done: boolean;
};

function cn(...classes: Array<string | false | undefined | null>) {
  return classes.filter(Boolean).join(" ");
}

export default function ClienteDetailPage() {
  const { id } = useParams();
  const clientId = id ?? "";

  const client = mock.clients.find((c) => c.id === clientId);
  const docs = mock.documents.filter((d) => d.clientId === clientId);

  // UI-only checklist state
  const [items, setItems] = React.useState<ChecklistItem[]>([
    { id: "cl1", label: "Identificación oficial", notes: "", done: false },
    { id: "cl2", label: "Comprobante de domicilio", notes: "", done: true },
    { id: "cl3", label: "Estados de cuenta (últimos 3 meses)", notes: "", done: false },
    { id: "cl4", label: "Declaraciones / Constancias", notes: "", done: false },
  ]);

  const doneCount = items.filter((i) => i.done).length;

  // Dialog Nuevo
  const [newLabel, setNewLabel] = React.useState("");
  const [newNotes, setNewNotes] = React.useState("");

  // Dialog Editar
  const [editOpen, setEditOpen] = React.useState(false);
  const [editId, setEditId] = React.useState<string | null>(null);
  const [editLabel, setEditLabel] = React.useState("");
  const [editNotes, setEditNotes] = React.useState("");

  function toggleDone(itemId: string) {
    setItems((prev) =>
      prev.map((it) => (it.id === itemId ? { ...it, done: !it.done } : it))
    );
  }

  function addItem() {
    if (!newLabel.trim()) return;
    const id = `cl_${Date.now()}`;
    setItems((prev) => [
      { id, label: newLabel.trim(), notes: newNotes.trim(), done: false },
      ...prev,
    ]);
    setNewLabel("");
    setNewNotes("");
  }

  function openEdit(item: ChecklistItem) {
    setEditId(item.id);
    setEditLabel(item.label);
    setEditNotes(item.notes ?? "");
    setEditOpen(true);
  }

  function saveEdit() {
    if (!editId) return;
    if (!editLabel.trim()) return;

    setItems((prev) =>
      prev.map((it) =>
        it.id === editId
          ? { ...it, label: editLabel.trim(), notes: editNotes.trim() }
          : it
      )
    );
    setEditOpen(false);
    setEditId(null);
    setEditLabel("");
    setEditNotes("");
  }

  function deleteItem(itemId: string) {
    setItems((prev) => prev.filter((it) => it.id !== itemId));
  }

  if (!client) {
    return (
      <AppShell>
        <Card className="rounded-3xl border border-zinc-200/70 bg-white shadow-sm">
          <CardContent className="py-10 text-center text-sm text-zinc-600">
            Cliente no encontrado.
          </CardContent>
        </Card>
      </AppShell>
    );
  }

  return (
    <AppShell>
      {/* Header */}
      <PageHeader
        title={client.name}
        subtitle=""
        actions={
          <div className="flex items-center gap-2">
            <div className="hidden sm:inline-flex items-center gap-2 rounded-full border border-sky-200/70 bg-sky-50/60 px-3 py-1 text-xs text-sky-700">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-white/70 ring-1 ring-sky-200/60">
                <CheckSquare className="h-3.5 w-3.5 text-sky-600" />
              </span>
              {doneCount} / {items.length} checklist
            </div>

            <Button
              variant="outline"
              className="rounded-full border-zinc-200/70"
              asChild
            >
              <Link to="/documentos">
                <Upload className="mr-2 h-4 w-4" />
                Subir documentos
              </Link>
            </Button>
          </div>
        }
      />

      <Tabs defaultValue="checklist">
        {/* Tabs */}
        <TabsList className="rounded-full border border-zinc-200/70 bg-white p-1">
          <TabsTrigger
            value="checklist"
            className="rounded-full data-[state=active]:bg-sky-50 data-[state=active]:text-sky-700"
          >
            Checklist
          </TabsTrigger>
          <TabsTrigger
            value="documentos"
            className="rounded-full data-[state=active]:bg-sky-50 data-[state=active]:text-sky-700"
          >
            Documentos
          </TabsTrigger>
        </TabsList>

        {/* CHECKLIST */}
        <TabsContent value="checklist" className="mt-4">
          <Card
            className={cn(
              "rounded-3xl border border-zinc-200/70 bg-white shadow-sm",
              "border-l-4 border-l-sky-300"
            )}
          >
            <CardHeader className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <CardTitle className="text-base text-zinc-900">
                  Checklist digital
                </CardTitle>
                <div className="mt-1 text-sm text-zinc-500">
                  Marca, edita o elimina requisitos por cliente.
                </div>
              </div>

              <Dialog>
                <DialogTrigger asChild>
                  <Button
                  variant="outline"
                  className="rounded-full bg-white text-zinc-900 border border-zinc-200/70 hover:bg-zinc-50 shadow-sm"
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Nuevo item
                </Button>
                </DialogTrigger>

                <DialogContent className="sm:max-w-lg">
                  <DialogHeader>
                    <DialogTitle>Agregar item</DialogTitle>
                  </DialogHeader>

                  <div className="grid gap-4 py-2">
                    <div className="grid gap-2">
                      <Label>Requisito</Label>
                      <Input
                        value={newLabel}
                        onChange={(e) => setNewLabel(e.target.value)}
                        placeholder="Ej. Carátula de estado de cuenta"
                        className="rounded-2xl"
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label>Notas</Label>
                      <Textarea
                        value={newNotes}
                        onChange={(e) => setNewNotes(e.target.value)}
                        placeholder="Opcional"
                        className="rounded-2xl"
                      />
                    </div>
                  </div>

                  <DialogFooter>
                    <Button variant="outline" className="rounded-2xl">
                      Cancelar
                    </Button>
                    <Button className="rounded-2xl" onClick={addItem}>
                      Guardar
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </CardHeader>

            <CardContent className="bg-gradient-to-br from-sky-50/40 to-white rounded-b-3xl">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-b border-sky-200/60 bg-sky-50/30">
                      <TableHead className="w-[64px]">Listo</TableHead>
                      <TableHead>Requisito</TableHead>
                      <TableHead>Notas</TableHead>
                      <TableHead className="text-right">Acciones</TableHead>
                    </TableRow>
                  </TableHeader>

                  <TableBody>
                    {items.map((it) => (
                      <TableRow
                        key={it.id}
                        className="border-b border-zinc-200/50 hover:bg-sky-50/30"
                      >
                        <TableCell>
                          {/* ✅ Checkbox verde cuando checked */}
                          <Checkbox
                            checked={it.done}
                            onCheckedChange={() => toggleDone(it.id)}
                            className="
                              border-zinc-300
                              data-[state=checked]:bg-emerald-500
                              data-[state=checked]:border-emerald-500
                              data-[state=checked]:text-white
                            "
                          />
                        </TableCell>

                        <TableCell className="font-medium text-zinc-900">
                          <span className={cn(it.done && "line-through text-zinc-400")}>
                            {it.label}
                          </span>
                        </TableCell>

                        <TableCell className="text-sm text-zinc-500">
                          {it.notes?.trim() ? it.notes : "—"}
                        </TableCell>

                        <TableCell className="text-right">
                          <div className="inline-flex gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              className="rounded-full border-zinc-200/70"
                              onClick={() => openEdit(it)}
                            >
                              <Pencil className="mr-2 h-4 w-4" />
                              Editar
                            </Button>

                            <Button
                              variant="outline"
                              size="sm"
                              className="rounded-full border-zinc-200/70 hover:border-rose-200 hover:bg-rose-50/60 hover:text-rose-700"
                              onClick={() => deleteItem(it.id)}
                            >
                              <Trash2 className="mr-2 h-4 w-4" />
                              Eliminar
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}

                    {items.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={4} className="py-10 text-center text-sm text-zinc-500">
                          No hay items en el checklist.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          {/* Edit dialog */}
          <Dialog open={editOpen} onOpenChange={setEditOpen}>
            <DialogContent className="sm:max-w-lg">
              <DialogHeader>
                <DialogTitle>Editar item</DialogTitle>
              </DialogHeader>

              <div className="grid gap-4 py-2">
                <div className="grid gap-2">
                  <Label>Requisito</Label>
                  <Input
                    value={editLabel}
                    onChange={(e) => setEditLabel(e.target.value)}
                    placeholder="Ej. Identificación oficial"
                    className="rounded-2xl"
                  />
                </div>

                <div className="grid gap-2">
                  <Label>Notas</Label>
                  <Textarea
                    value={editNotes}
                    onChange={(e) => setEditNotes(e.target.value)}
                    placeholder="Opcional"
                    className="rounded-2xl"
                  />
                </div>
              </div>

              <DialogFooter>
                <Button
                  variant="outline"
                  className="rounded-2xl"
                  onClick={() => setEditOpen(false)}
                >
                  Cancelar
                </Button>
                <Button className="rounded-2xl" onClick={saveEdit}>
                  Guardar cambios
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </TabsContent>

        {/* DOCUMENTOS (✅ arreglado para que NO se vea centrado/vacío) */}
        <TabsContent value="documentos" className="mt-4">
          <Card
            className={cn(
              "rounded-3xl border border-zinc-200/70 bg-white shadow-sm",
              "border-l-4 border-l-sky-300"
            )}
          >
            {/* ✅ Header alineado, pill compacto a la derecha */}
            <CardHeader className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <CardTitle className="text-base text-zinc-900">Documentos</CardTitle>
                <div className="mt-1 text-sm text-zinc-500">
                  Archivos asociados al cliente.
                </div>
              </div>

              <div className="inline-flex items-center gap-2 rounded-full border border-sky-200/70 bg-sky-50/60 px-3 py-1 text-xs text-sky-700">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-white/70 ring-1 ring-sky-200/60">
                  <FileText className="h-3.5 w-3.5 text-sky-600" />
                </span>
                {docs.length} documentos
              </div>
            </CardHeader>

            {/* ✅ fondo sutil azul + tabla con header azul */}
            <CardContent className="bg-gradient-to-br from-sky-50/40 to-white rounded-b-3xl">
              <Table>
                <TableHeader>
                  <TableRow className="border-b border-sky-200/60 bg-sky-50/30">
                    <TableHead>Archivo</TableHead>
                    <TableHead>Fecha</TableHead>
                    <TableHead>Estatus</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {docs.map((d) => (
                    <TableRow
                      key={d.id}
                      className="border-b border-zinc-200/50 hover:bg-sky-50/30"
                    >
                      <TableCell className="font-medium text-zinc-900">
                        {d.name}
                      </TableCell>
                      <TableCell className="text-zinc-600">
                        {d.uploadedAt}
                      </TableCell>
                      <TableCell>
                        <Badge
                          className="rounded-full"
                          variant={d.status === "Procesado" ? "default" : "secondary"}
                        >
                          {d.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}

                  {docs.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={3} className="py-10 text-center text-sm text-zinc-500">
                        No hay documentos para este cliente.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </AppShell>
  );
}