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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";

type ChecklistCategory = "empresa" | "personas" | "garantias";
type ChecklistStatus = "Pendiente" | "Aceptado" | "Rechazado";

type ChecklistItem = {
  id: string;
  label: string;
  notes?: string;
  done: boolean;
  category: ChecklistCategory;
  status: ChecklistStatus;
};

type MockChecklistDocument = {
  id: string;
  name: string;
  uploadedAt: string;
  status: "Procesado" | "Subido" | "Rechazado";
  category: ChecklistCategory;
};

function cn(...classes: Array<string | false | undefined | null>) {
  return classes.filter(Boolean).join(" ");
}

const categoryLabels: Record<ChecklistCategory, string> = {
  empresa: "Empresa",
  personas: "Personas Físicas",
  garantias: "Garantías",
};

export default function ClienteDetailPage() {
  const { id } = useParams();
  const clientId = id ?? "";

  const client = mock.clients.find((c) => c.id === clientId);

  const [items, setItems] = React.useState<ChecklistItem[]>([
    { id: "cl1", label: "Identificación oficial", notes: "", done: true, category: "personas", status: "Aceptado" },
    { id: "cl2", label: "Comprobante de domicilio (Petreos y Asfaltos SA de CV)", notes: "", done: true, category: "empresa", status: "Aceptado" },
    { id: "cl3", label: "Comprobante de domicilio (Socio 1)", notes: "", done: true, category: "personas", status: "Aceptado" },
    { id: "cl4", label: "Comprobante de domicilio (Socio 2)", notes: "", done: true, category: "personas", status: "Aceptado" },
    { id: "cl5", label: "INE/CURP (Socio 1)", notes: "", done: true, category: "personas", status: "Aceptado" },
    { id: "cl6", label: "INE/CURP (Socio 2)", notes: "", done: true, category: "personas", status: "Aceptado" },
    { id: "cl7", label: "Constancia de Situación Fiscal (Petreos y Asfaltos SA de CV)", notes: "", done: true, category: "empresa", status: "Aceptado" },
    { id: "cl8", label: "Constancia de Situación Fiscal (Socio 1)", notes: "", done: true, category: "personas", status: "Aceptado" },
    { id: "cl9", label: "Constancia de Situación Fiscal (Socio 2)", notes: "", done: true, category: "personas", status: "Aceptado" },
    { id: "cl10", label: "Acta Constitutiva", notes: "", done: true, category: "empresa", status: "Aceptado" },
    { id: "cl11", label: "Declaración de bienes particulares", notes: "", done: true, category: "garantias", status: "Aceptado" },
    { id: "cl12", label: "Escrituras patrimoniales", notes: "", done: true, category: "garantias", status: "Aceptado" },
    { id: "cl13", label: "Contrato Aval", notes: "", done: true, category: "garantias", status: "Aceptado" },
    { id: "cl14", label: "Reporte ESG", notes: "", done: false, category: "empresa", status: "Pendiente" },
    { id: "cl15", label: "Cuadro directivo de la estructura directiva", notes: "", done: false, category: "empresa", status: "Pendiente" },
    { id: "cl16", label: "Estados de cuenta (últimos 3 meses)", notes: "", done: true, category: "empresa", status: "Aceptado" },
    { id: "cl17", label: "Declaración Fiscal últimos 2 años", notes: "", done: true, category: "empresa", status: "Aceptado" },
    { id: "cl18", label: "CV de los principales directivos/socios", notes: "", done: false, category: "personas", status: "Pendiente" },
    { id: "cl19", label: "Reporte de Buró de Crédito (empresa)", notes: "", done: true, category: "empresa", status: "Aceptado" },
    { id: "cl20", label: "Reporte de Buró de Crédito (socios)", notes: "", done: true, category: "personas", status: "Aceptado" },
    { id: "cl21", label: "Proyecciones financieras del proyecto", notes: "", done: false, category: "empresa", status: "Pendiente" },
    { id: "cl22", label: "Estado de cuenta bancario de los últimos 12 meses", notes: "", done: false, category: "empresa", status: "Rechazado" },
  ]);

  const doneCount = items.filter((i) => i.done).length;

  const groupedItems: Record<ChecklistCategory, ChecklistItem[]> = {
    empresa: items.filter((it) => it.category === "empresa"),
    personas: items.filter((it) => it.category === "personas"),
    garantias: items.filter((it) => it.category === "garantias"),
  };

  const checklistDocuments: MockChecklistDocument[] = items.map((it, index) => ({
    id: `check-doc-${it.id}`,
    name: `${it.label.replace(/[()]/g, "").replace(/\s+/g, "_")}.pdf`,
    uploadedAt: `2026-02-${String((index % 9) + 10).padStart(2, "0")}`,
    status:
      it.status === "Aceptado"
        ? "Procesado"
        : it.status === "Rechazado"
        ? "Rechazado"
        : "Subido",
    category: it.category,
  }));

  const groupedDocuments: Record<ChecklistCategory, MockChecklistDocument[]> = {
    empresa: checklistDocuments.filter((doc) => doc.category === "empresa"),
    personas: checklistDocuments.filter((doc) => doc.category === "personas"),
    garantias: checklistDocuments.filter((doc) => doc.category === "garantias"),
  };

  const [newLabel, setNewLabel] = React.useState("");
  const [newNotes, setNewNotes] = React.useState("");
  const [newCategory, setNewCategory] = React.useState<ChecklistCategory>("empresa");

  const [editOpen, setEditOpen] = React.useState(false);
  const [editId, setEditId] = React.useState<string | null>(null);
  const [editLabel, setEditLabel] = React.useState("");
  const [editNotes, setEditNotes] = React.useState("");
  const [editCategory, setEditCategory] = React.useState<ChecklistCategory>("empresa");

  function toggleDone(itemId: string) {
    setItems((prev) =>
      prev.map((it) => (it.id === itemId ? { ...it, done: !it.done } : it))
    );
  }

  function updateStatus(itemId: string, status: ChecklistStatus) {
    setItems((prev) =>
      prev.map((it) => (it.id === itemId ? { ...it, status } : it))
    );
  }

  function updateNotes(itemId: string, notes: string) {
    setItems((prev) =>
      prev.map((it) => (it.id === itemId ? { ...it, notes } : it))
    );
  }

  function addItem() {
    if (!newLabel.trim()) return;

    const id = `cl_${Date.now()}`;
    setItems((prev) => [
      {
        id,
        label: newLabel.trim(),
        notes: newNotes.trim(),
        done: false,
        category: newCategory,
        status: "Pendiente",
      },
      ...prev,
    ]);

    setNewLabel("");
    setNewNotes("");
    setNewCategory("empresa");
  }

  function openEdit(item: ChecklistItem) {
    setEditId(item.id);
    setEditLabel(item.label);
    setEditNotes(item.notes ?? "");
    setEditCategory(item.category);
    setEditOpen(true);
  }

  function saveEdit() {
    if (!editId || !editLabel.trim()) return;

    setItems((prev) =>
      prev.map((it) =>
        it.id === editId
          ? {
              ...it,
              label: editLabel.trim(),
              notes: editNotes.trim(),
              category: editCategory,
            }
          : it
      )
    );

    setEditOpen(false);
    setEditId(null);
    setEditLabel("");
    setEditNotes("");
    setEditCategory("empresa");
  }

  function deleteItem(itemId: string) {
    setItems((prev) => prev.filter((it) => it.id !== itemId));
  }

  function getStatusClasses(status: ChecklistStatus) {
    if (status === "Aceptado") {
      return "border-emerald-200 bg-emerald-50 text-emerald-700";
    }
    if (status === "Rechazado") {
      return "border-rose-200 bg-rose-50 text-rose-700";
    }
    return "border-amber-200 bg-amber-50 text-amber-700";
  }

  function getDocumentStatusClasses(status: MockChecklistDocument["status"]) {
    if (status === "Procesado") {
      return "border-emerald-200 bg-emerald-50 text-emerald-700";
    }
    if (status === "Rechazado") {
      return "border-rose-200 bg-rose-50 text-rose-700";
    }
    return "border-amber-200 bg-amber-50 text-amber-700";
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
          <TabsTrigger
            value="curriculum"
            className="rounded-full data-[state=active]:bg-sky-50 data-[state=active]:text-sky-700"
          >
            Currículum
          </TabsTrigger>
        </TabsList>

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
                      <Label>Categoría</Label>
                      <Select
                        value={newCategory}
                        onValueChange={(value) =>
                          setNewCategory(value as ChecklistCategory)
                        }
                      >
                        <SelectTrigger className="h-11 rounded-2xl border border-zinc-200 bg-white text-sm">
                          <SelectValue placeholder="Selecciona una categoría" />
                        </SelectTrigger>
                        <SelectContent className="rounded-2xl border border-zinc-200/70 bg-white shadow-lg">
                          <SelectItem value="empresa">Empresa</SelectItem>
                          <SelectItem value="personas">Personas Físicas</SelectItem>
                          <SelectItem value="garantias">Garantías</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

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

            <CardContent className="space-y-6 bg-gradient-to-br from-sky-50/40 to-white rounded-b-3xl">
              {(["empresa", "personas", "garantias"] as ChecklistCategory[]).map(
                (category) => {
                  const sectionItems = groupedItems[category];

                  return (
                    <div
                      key={category}
                      className="overflow-hidden rounded-3xl border border-zinc-200/60 bg-white shadow-sm"
                    >
                      <div className="border-b border-sky-100 bg-sky-50/50 px-5 py-4">
                        <h3 className="text-sm font-semibold text-zinc-900">
                          {categoryLabels[category]}
                        </h3>
                        <p className="mt-1 text-xs text-zinc-500">
                          {category === "empresa" &&
                            "Documentación general de la empresa."}
                          {category === "personas" &&
                            "Documentos de personas físicas relacionadas."}
                          {category === "garantias" &&
                            "Documentos de respaldo y garantías."}
                        </p>
                      </div>

                      <div className="overflow-x-auto">
                        <Table>
                          <TableHeader>
                            <TableRow className="border-b border-sky-200/60 bg-sky-50/30">
                              <TableHead className="w-[64px]">Listo</TableHead>
                              <TableHead>Requisito</TableHead>
                              <TableHead>Notas</TableHead>
                              <TableHead className="w-[180px]">Estado</TableHead>
                              <TableHead className="text-right">Acciones</TableHead>
                            </TableRow>
                          </TableHeader>

                          <TableBody>
                            {sectionItems.map((it) => (
                              <TableRow
                                key={it.id}
                                className="border-b border-zinc-200/50 hover:bg-sky-50/30 align-top"
                              >
                                <TableCell>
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
                                  <span
                                    className={cn(
                                      it.done && "line-through text-zinc-400"
                                    )}
                                  >
                                    {it.label}
                                  </span>
                                </TableCell>

                                <TableCell className="w-[190px]">
                                  <Input
                                    value={it.notes ?? ""}
                                    onChange={(e) => updateNotes(it.id, e.target.value)}
                                    placeholder="Notas..."
                                    className="h-10 w-[170px] rounded-2xl border-zinc-200/70 bg-white text-sm"
                                  />
                                </TableCell>

                                <TableCell>
                                  <Select
                                    value={it.status}
                                    onValueChange={(value) =>
                                      updateStatus(it.id, value as ChecklistStatus)
                                    }
                                  >
                                    <SelectTrigger
                                      className={cn(
                                        "h-10 w-[155px] rounded-full border text-sm font-medium shadow-sm",
                                        "focus:ring-2 focus:ring-sky-100 focus:ring-offset-0",
                                        getStatusClasses(it.status)
                                      )}
                                    >
                                      <SelectValue placeholder="Estado" />
                                    </SelectTrigger>

                                    <SelectContent className="rounded-2xl border border-zinc-200/70 bg-white shadow-lg">
                                      <SelectItem value="Pendiente">Pendiente</SelectItem>
                                      <SelectItem value="Aceptado">Aceptado</SelectItem>
                                      <SelectItem value="Rechazado">Rechazado</SelectItem>
                                    </SelectContent>
                                  </Select>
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

                            {sectionItems.length === 0 && (
                              <TableRow>
                                <TableCell
                                  colSpan={5}
                                  className="py-10 text-center text-sm text-zinc-500"
                                >
                                  No hay items en la sección de{" "}
                                  <span className="font-medium text-zinc-700">
                                    {categoryLabels[category]}
                                  </span>
                                  .
                                </TableCell>
                              </TableRow>
                            )}
                          </TableBody>
                        </Table>
                      </div>
                    </div>
                  );
                }
              )}
            </CardContent>
          </Card>

          <Dialog open={editOpen} onOpenChange={setEditOpen}>
            <DialogContent className="sm:max-w-lg">
              <DialogHeader>
                <DialogTitle>Editar item</DialogTitle>
              </DialogHeader>

              <div className="grid gap-4 py-2">
                <div className="grid gap-2">
                  <Label>Categoría</Label>
                  <Select
                    value={editCategory}
                    onValueChange={(value) =>
                      setEditCategory(value as ChecklistCategory)
                    }
                  >
                    <SelectTrigger className="h-11 rounded-2xl border border-zinc-200 bg-white text-sm">
                      <SelectValue placeholder="Selecciona una categoría" />
                    </SelectTrigger>
                    <SelectContent className="rounded-2xl border border-zinc-200/70 bg-white shadow-lg">
                      <SelectItem value="empresa">Empresa</SelectItem>
                      <SelectItem value="personas">Personas Físicas</SelectItem>
                      <SelectItem value="garantias">Garantías</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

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

        <TabsContent value="documentos" className="mt-4">
          <Card
            className={cn(
              "rounded-3xl border border-zinc-200/70 bg-white shadow-sm",
              "border-l-4 border-l-sky-300"
            )}
          >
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
                {checklistDocuments.length} documentos
              </div>
            </CardHeader>

            <CardContent className="space-y-6 bg-gradient-to-br from-sky-50/40 to-white rounded-b-3xl">
              {(["empresa", "personas", "garantias"] as ChecklistCategory[]).map(
                (category) => {
                  const sectionDocs = groupedDocuments[category];

                  return (
                    <div
                      key={category}
                      className="overflow-hidden rounded-3xl border border-zinc-200/60 bg-white shadow-sm"
                    >
                      <div className="border-b border-sky-100 bg-sky-50/50 px-5 py-4">
                        <h3 className="text-sm font-semibold text-zinc-900">
                          {categoryLabels[category]}
                        </h3>
                        <p className="mt-1 text-xs text-zinc-500">
                          {category === "empresa" &&
                            "Documentos mock generados a partir del checklist de empresa."}
                          {category === "personas" &&
                            "Documentos mock generados a partir del checklist de personas físicas."}
                          {category === "garantias" &&
                            "Documentos mock generados a partir del checklist de garantías."}
                        </p>
                      </div>

                      <Table>
                        <TableHeader>
                          <TableRow className="border-b border-sky-200/60 bg-sky-50/30">
                            <TableHead>Archivo</TableHead>
                            <TableHead>Fecha</TableHead>
                            <TableHead>Estatus</TableHead>
                          </TableRow>
                        </TableHeader>

                        <TableBody>
                          {sectionDocs.map((d) => (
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
                                <span
                                  className={cn(
                                    "inline-flex rounded-full border px-3 py-1 text-xs font-medium",
                                    getDocumentStatusClasses(d.status)
                                  )}
                                >
                                  {d.status}
                                </span>
                              </TableCell>
                            </TableRow>
                          ))}

                          {sectionDocs.length === 0 && (
                            <TableRow>
                              <TableCell
                                colSpan={3}
                                className="py-10 text-center text-sm text-zinc-500"
                              >
                                No hay documentos en la sección de{" "}
                                <span className="font-medium text-zinc-700">
                                  {categoryLabels[category]}
                                </span>
                                .
                              </TableCell>
                            </TableRow>
                          )}
                        </TableBody>
                      </Table>
                    </div>
                  );
                }
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="curriculum" className="mt-4">
          <Card
            className={cn(
              "rounded-3xl border border-zinc-200/70 bg-white shadow-sm",
              "border-l-4 border-l-sky-300"
            )}
          >
            <CardHeader>
              <CardTitle className="text-base text-zinc-900">
                Currículum del cliente
              </CardTitle>

              <p className="text-sm text-zinc-500">
                Información general, KPIs y documentos clave del cliente.
              </p>
            </CardHeader>

            <CardContent className="space-y-6 bg-gradient-to-br from-sky-50/35 via-white to-white rounded-b-3xl">
              <div className="rounded-3xl border border-sky-100 bg-white p-5 shadow-sm shadow-sky-100/50">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-sky-100 bg-sky-50 text-xs text-sky-500 shadow-sm shadow-sky-100/50">
                    Logo
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-lg font-semibold text-zinc-900">
                      {client.name}
                    </p>

                    <p className="mt-1 text-sm text-zinc-500">
                      Empresa dedicada a servicios financieros.
                    </p>

                    <div className="mt-3 flex flex-wrap gap-2">
                      <Badge className="rounded-full bg-sky-50 text-sky-700 hover:bg-sky-50">
                        Sector: Financiero
                      </Badge>
                      <Badge className="rounded-full bg-zinc-100 text-zinc-700 hover:bg-zinc-100">
                        Cliente activo
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 lg:grid-cols-2">
                <Card className="rounded-3xl border border-zinc-200/60 bg-white shadow-sm shadow-sky-100/40">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm text-zinc-900">
                      Socios y directivos
                    </CardTitle>
                    <p className="text-xs text-zinc-500">
                      Principales perfiles asociados al cliente.
                    </p>
                  </CardHeader>

                  <CardContent className="space-y-3">
                    <div className="rounded-2xl border border-zinc-200/60 bg-zinc-50/70 px-4 py-3">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-sm font-medium text-zinc-900">
                          Ana López
                        </span>
                        <span className="rounded-full bg-white px-2.5 py-1 text-xs text-zinc-600 border border-zinc-200/70">
                          CEO
                        </span>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-zinc-200/60 bg-zinc-50/70 px-4 py-3">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-sm font-medium text-zinc-900">
                          Carlos Díaz
                        </span>
                        <span className="rounded-full bg-white px-2.5 py-1 text-xs text-zinc-600 border border-zinc-200/70">
                          CTO
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="rounded-3xl border border-zinc-200/60 bg-white shadow-sm shadow-sky-100/40">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm text-zinc-900">
                      Currículum empresarial
                    </CardTitle>
                    <p className="text-xs text-zinc-500">
                      Sube el currículum o perfil corporativo del cliente.
                    </p>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <div className="rounded-3xl border border-dashed border-sky-200 bg-sky-50/50 p-5 text-center shadow-inner">
                      <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-white shadow-sm shadow-sky-100/50 border border-sky-100">
                        <Upload className="h-5 w-5 text-sky-600" />
                      </div>

                      <p className="text-sm font-medium text-zinc-900">
                        Subir currículum
                      </p>

                      <p className="mt-1 text-xs text-zinc-500">
                        PDF, DOC o DOCX con información institucional o trayectoria del cliente.
                      </p>

                      <div className="mt-4 flex justify-center">
                        <Button
                          variant="outline"
                          className="rounded-full border-sky-200 bg-white text-zinc-900 hover:bg-sky-50"
                        >
                          <Upload className="mr-2 h-4 w-4" />
                          Seleccionar archivo
                        </Button>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-zinc-200/60 bg-zinc-50/70 px-4 py-3">
                      <p className="text-xs uppercase tracking-wide text-zinc-400">
                        Estado
                      </p>
                      <p className="mt-1 text-sm font-medium text-zinc-700">
                        Ningún currículum cargado
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div>
                <div className="mb-3">
                  <h3 className="text-sm font-semibold text-zinc-900">
                    Indicadores clave
                  </h3>
                  <p className="text-xs text-zinc-500">
                    Resumen ejecutivo del perfil del cliente.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  <Card className="rounded-3xl border border-zinc-200/60 bg-white shadow-sm shadow-sky-100/40">
                    <CardContent className="p-5">
                      <p className="text-sm text-zinc-500">Buró de crédito</p>
                      <p className="mt-1 text-2xl font-semibold text-zinc-900">720</p>
                      <Badge className="mt-3 rounded-full bg-emerald-50 text-emerald-700 hover:bg-emerald-50">
                        OK
                      </Badge>
                    </CardContent>
                  </Card>

                  <Card className="rounded-3xl border border-zinc-200/60 bg-white shadow-sm shadow-sky-100/40">
                    <CardContent className="p-5">
                      <p className="text-sm text-zinc-500">Temas legales</p>
                      <p className="mt-1 text-sm font-medium text-zinc-900">
                        1 incidente menor
                      </p>
                      <Badge
                        variant="secondary"
                        className="mt-3 rounded-full bg-amber-50 text-amber-700 hover:bg-amber-50"
                      >
                        Revisar
                      </Badge>
                    </CardContent>
                  </Card>

                  <Card className="rounded-3xl border border-zinc-200/60 bg-white shadow-sm shadow-sky-100/40">
                    <CardContent className="p-5">
                      <p className="text-sm text-zinc-500">Temas fiscales</p>
                      <p className="mt-1 text-sm font-medium text-zinc-900">
                        Sin incidencias
                      </p>
                      <Badge className="mt-3 rounded-full bg-emerald-50 text-emerald-700 hover:bg-emerald-50">
                        OK
                      </Badge>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <div>
                <div className="mb-3">
                  <h3 className="text-sm font-semibold text-zinc-900">
                    Documentos clave
                  </h3>
                  <p className="text-xs text-zinc-500">
                    Archivos relevantes para evaluación del cliente.
                  </p>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <Card className="rounded-3xl border border-zinc-200/60 bg-white shadow-sm shadow-sky-100/40">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm text-zinc-900">
                        Reporte ESG
                      </CardTitle>
                    </CardHeader>

                    <CardContent className="space-y-3">
                      <div className="rounded-2xl border border-zinc-200/60 bg-zinc-50/70 p-4">
                        <Button
                          variant="outline"
                          className="rounded-full border-zinc-200/70 bg-white hover:bg-sky-50"
                        >
                          <Upload className="mr-2 h-4 w-4" />
                          Subir reporte
                        </Button>

                        <p className="mt-3 text-xs text-zinc-500">
                          Ningún reporte cargado.
                        </p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="rounded-3xl border border-zinc-200/60 bg-white shadow-sm shadow-sky-100/40">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm text-zinc-900">
                        Contrato de garantía
                      </CardTitle>
                    </CardHeader>

                    <CardContent className="space-y-3">
                      <div className="rounded-2xl border border-zinc-200/60 bg-zinc-50/70 p-4">
                        <Button
                          variant="outline"
                          className="rounded-full border-zinc-200/70 bg-white hover:bg-sky-50"
                        >
                          <Upload className="mr-2 h-4 w-4" />
                          Subir contrato
                        </Button>

                        <p className="mt-3 text-xs text-zinc-500">
                          Ningún contrato cargado.
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </AppShell>
  );
}