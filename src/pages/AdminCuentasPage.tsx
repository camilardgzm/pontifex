import * as React from "react";
import AppShell from "../layout/AppShell";

import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";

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

import { Plus, Pencil, Trash2, Shield } from "lucide-react";

// -----------------------------
// Utils
// -----------------------------
function cn(...classes: Array<string | false | undefined | null>) {
  return classes.filter(Boolean).join(" ");
}

type Role = "admin" | "ejecutivo" | "viewer";
type Status = "activo" | "inactivo";

type User = {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: Status;
  createdAt: string;
};

function roleLabel(role: Role) {
  if (role === "admin") return "Admin";
  if (role === "ejecutivo") return "Ejecutivo";
  return "Viewer";
}

function statusLabel(status: Status) {
  return status === "activo" ? "Activo" : "Inactivo";
}

function todayISO() {
  const d = new Date();
  const yyyy = String(d.getFullYear());
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

// -----------------------------
// Page
// -----------------------------
export default function AdminCuentasPage() {
  const [users, setUsers] = React.useState<User[]>([
    {
      id: "u1",
      name: "Camila Rodríguez",
      email: "camila@empresa.com",
      role: "admin",
      status: "activo",
      createdAt: "2026-02-10",
    },
    {
      id: "u2",
      name: "Juan Pérez",
      email: "juan@empresa.com",
      role: "ejecutivo",
      status: "activo",
      createdAt: "2026-02-12",
    },
    {
      id: "u3",
      name: "Ana López",
      email: "ana@empresa.com",
      role: "viewer",
      status: "inactivo",
      createdAt: "2026-02-20",
    },
  ]);

  // ---- Nuevo usuario (dialog)
  const [createOpen, setCreateOpen] = React.useState(false);
  const [newName, setNewName] = React.useState("");
  const [newEmail, setNewEmail] = React.useState("");
  const [newRole, setNewRole] = React.useState<Role>("viewer");
  const [newStatus, setNewStatus] = React.useState<Status>("activo");

  function resetCreateForm() {
    setNewName("");
    setNewEmail("");
    setNewRole("viewer");
    setNewStatus("activo");
  }

  function createUser() {
    const name = newName.trim();
    const email = newEmail.trim().toLowerCase();

    if (!name || !email) return;

    // Evitar duplicados por email
    const exists = users.some((u) => u.email.toLowerCase() === email);
    if (exists) return;

    const id = `u_${Date.now()}`;
    const user: User = {
      id,
      name,
      email,
      role: newRole,
      status: newStatus,
      createdAt: todayISO(),
    };

    setUsers((prev) => [user, ...prev]);
    setCreateOpen(false);
    resetCreateForm();
  }

  // ---- Editar (dialog)
  const [editOpen, setEditOpen] = React.useState(false);
  const [editId, setEditId] = React.useState<string | null>(null);
  const [editName, setEditName] = React.useState("");
  const [editEmail, setEditEmail] = React.useState("");
  const [editRole, setEditRole] = React.useState<Role>("viewer");
  const [editStatus, setEditStatus] = React.useState<Status>("activo");

  function openEdit(u: User) {
    setEditId(u.id);
    setEditName(u.name);
    setEditEmail(u.email);
    setEditRole(u.role);
    setEditStatus(u.status);
    setEditOpen(true);
  }

  function saveEdit() {
    if (!editId) return;

    const name = editName.trim();
    const email = editEmail.trim().toLowerCase();
    if (!name || !email) return;

    // Evitar que el email choque con otro usuario
    const emailTaken = users.some(
      (u) => u.id !== editId && u.email.toLowerCase() === email
    );
    if (emailTaken) return;

    setUsers((prev) =>
      prev.map((u) =>
        u.id === editId
          ? { ...u, name, email, role: editRole, status: editStatus }
          : u
      )
    );

    setEditOpen(false);
    setEditId(null);
  }

  // ---- Borrar (confirm dialog)
  const [deleteOpen, setDeleteOpen] = React.useState(false);
  const [deleteId, setDeleteId] = React.useState<string | null>(null);

  const deleteUser = React.useMemo(
    () => users.find((u) => u.id === deleteId) ?? null,
    [users, deleteId]
  );

  function openDelete(u: User) {
    setDeleteId(u.id);
    setDeleteOpen(true);
  }

  function confirmDelete() {
    if (!deleteId) return;
    setUsers((prev) => prev.filter((u) => u.id !== deleteId));
    setDeleteOpen(false);
    setDeleteId(null);
  }

  const activeCount = users.filter((u) => u.status === "activo").length;

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Header minimal */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-sky-50 ring-1 ring-sky-200/60">
              <Shield className="h-5 w-5 text-sky-600" />
            </div>
            <div className="leading-tight">
              <div className="text-lg font-semibold text-zinc-900">
                Administración de cuentas
              </div>
              <div className="text-xs text-zinc-500">
                {activeCount} activas • {users.length} total
              </div>
            </div>
          </div>

          {/* Botón blanco con letra negra */}
          <Dialog open={createOpen} onOpenChange={setCreateOpen}>
            <DialogTrigger asChild>
              <Button className="rounded-full bg-white text-black border border-zinc-200 hover:bg-zinc-50">
                <Plus className="mr-2 h-4 w-4" />
                Nuevo usuario
              </Button>
            </DialogTrigger>

            <DialogContent className="sm:max-w-lg">
              <DialogHeader>
                <DialogTitle>Crear usuario</DialogTitle>
              </DialogHeader>

              <div className="grid gap-4 py-2">
                <div className="grid gap-2">
                  <Label>Nombre</Label>
                  <Input
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Ej. María González"
                    className="rounded-2xl"
                  />
                </div>

                <div className="grid gap-2">
                  <Label>Email</Label>
                  <Input
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    placeholder="correo@dominio.com"
                    className="rounded-2xl"
                  />
                  {newEmail.trim() &&
                    users.some(
                      (u) =>
                        u.email.toLowerCase() === newEmail.trim().toLowerCase()
                    ) && (
                      <div className="text-xs text-rose-600">
                        Ese email ya existe.
                      </div>
                    )}
                </div>

                <div className="grid gap-2">
                  <Label>Rol</Label>
                  <Select value={newRole} onValueChange={(v) => setNewRole(v as Role)}>
                    <SelectTrigger className="rounded-2xl">
                      <SelectValue placeholder="Selecciona" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="admin">Admin</SelectItem>
                      <SelectItem value="ejecutivo">Ejecutivo</SelectItem>
                      <SelectItem value="viewer">Viewer</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid gap-2">
                  <Label>Estatus</Label>
                  <Select
                    value={newStatus}
                    onValueChange={(v) => setNewStatus(v as Status)}
                  >
                    <SelectTrigger className="rounded-2xl">
                      <SelectValue placeholder="Selecciona" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="activo">Activo</SelectItem>
                      <SelectItem value="inactivo">Inactivo</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <DialogFooter>
                <Button
                  variant="outline"
                  className="rounded-full"
                  onClick={() => {
                    setCreateOpen(false);
                    resetCreateForm();
                  }}
                >
                  Cancelar
                </Button>

                <Button
                  className="rounded-full"
                  onClick={createUser}
                  disabled={
                    !newName.trim() ||
                    !newEmail.trim() ||
                    users.some(
                      (u) =>
                        u.email.toLowerCase() === newEmail.trim().toLowerCase()
                    )
                  }
                >
                  Guardar
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {/* Tabla / lista */}
        <Card className="rounded-3xl border border-zinc-200/70 bg-white shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold text-zinc-900">
              Usuarios del sistema
            </CardTitle>
            <div className="text-xs text-zinc-500">
              Administra roles, accesos y estatus.
            </div>
          </CardHeader>

          <CardContent>
            <div className="divide-y divide-zinc-200/70">
              {users.map((u) => {
                const statusPill =
                  u.status === "activo"
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-zinc-100 text-zinc-600";

                const rolePill =
                  u.role === "admin"
                    ? "bg-violet-100 text-violet-700"
                    : u.role === "ejecutivo"
                    ? "bg-sky-100 text-sky-700"
                    : "bg-amber-100 text-amber-800";

                return (
                  <div
                    key={u.id}
                    className="flex flex-col gap-3 py-4 md:flex-row md:items-center md:justify-between"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-zinc-900 truncate">
                        {u.name}
                      </div>
                      <div className="text-xs text-zinc-500 truncate">
                        {u.email} • Creado {u.createdAt}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 md:justify-end">
                      <Badge className={cn("rounded-full", rolePill)} variant={"secondary" as any}>
                        {roleLabel(u.role)}
                      </Badge>

                      <Badge className={cn("rounded-full", statusPill)} variant={"secondary" as any}>
                        {statusLabel(u.status)}
                      </Badge>

                      <Button
                        variant="outline"
                        size="sm"
                        className="rounded-full bg-white text-black border border-zinc-200 hover:bg-zinc-50"
                        onClick={() => openEdit(u)}
                      >
                        <Pencil className="mr-2 h-4 w-4" />
                        Editar
                      </Button>

                      <Button
                        variant="outline"
                        size="sm"
                        className="rounded-full border border-rose-200 bg-rose-50/60 text-rose-700 hover:bg-rose-50"
                        onClick={() => openDelete(u)}
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Borrar
                      </Button>
                    </div>
                  </div>
                );
              })}

              {users.length === 0 && (
                <div className="py-10 text-center text-sm text-zinc-500">
                  No hay usuarios aún.
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* EDIT DIALOG */}
        <Dialog open={editOpen} onOpenChange={setEditOpen}>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>Editar usuario</DialogTitle>
            </DialogHeader>

            <div className="grid gap-4 py-2">
              <div className="grid gap-2">
                <Label>Nombre</Label>
                <Input
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="rounded-2xl"
                />
              </div>

              <div className="grid gap-2">
                <Label>Email</Label>
                <Input
                  value={editEmail}
                  onChange={(e) => setEditEmail(e.target.value)}
                  className="rounded-2xl"
                />
                {editEmail.trim() &&
                  editId &&
                  users.some(
                    (u) =>
                      u.id !== editId &&
                      u.email.toLowerCase() === editEmail.trim().toLowerCase()
                  ) && (
                    <div className="text-xs text-rose-600">
                      Ese email ya está usado por otro usuario.
                    </div>
                  )}
              </div>

              <div className="grid gap-2">
                <Label>Rol</Label>
                <Select value={editRole} onValueChange={(v) => setEditRole(v as Role)}>
                  <SelectTrigger className="rounded-2xl">
                    <SelectValue placeholder="Selecciona" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">Admin</SelectItem>
                    <SelectItem value="ejecutivo">Ejecutivo</SelectItem>
                    <SelectItem value="viewer">Viewer</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label>Estatus</Label>
                <Select value={editStatus} onValueChange={(v) => setEditStatus(v as Status)}>
                  <SelectTrigger className="rounded-2xl">
                    <SelectValue placeholder="Selecciona" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="activo">Activo</SelectItem>
                    <SelectItem value="inactivo">Inactivo</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <DialogFooter>
              <Button
                variant="outline"
                className="rounded-full"
                onClick={() => setEditOpen(false)}
              >
                Cancelar
              </Button>

              <Button
                className="rounded-full"
                onClick={saveEdit}
                disabled={
                  !editName.trim() ||
                  !editEmail.trim() ||
                  (editId
                    ? users.some(
                        (u) =>
                          u.id !== editId &&
                          u.email.toLowerCase() === editEmail.trim().toLowerCase()
                      )
                    : false)
                }
              >
                Guardar cambios
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* DELETE CONFIRM DIALOG */}
        <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Eliminar usuario</DialogTitle>
            </DialogHeader>

            <div className="text-sm text-zinc-600">
              ¿Seguro que quieres borrar a{" "}
              <span className="font-medium text-zinc-900">
                {deleteUser?.name ?? "este usuario"}
              </span>
              ? Esta acción no se puede deshacer.
            </div>

            <DialogFooter>
              <Button
                variant="outline"
                className="rounded-full"
                onClick={() => setDeleteOpen(false)}
              >
                Cancelar
              </Button>

              <Button
                className="rounded-full bg-rose-600 text-white hover:bg-rose-700"
                onClick={confirmDelete}
              >
                Borrar
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </AppShell>
  );
}