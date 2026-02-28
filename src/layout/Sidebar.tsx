import React from "react";
import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, Users, FileText, Wand2, BarChart3, UsersRound } from "lucide-react";
import { mock } from "../data/mock";

function cn(...classes: Array<string | undefined | false>) {
  return classes.filter(Boolean).join(" ");
}

function NavItem({
  to,
  icon,
  label,
  compact,
}: {
  to: string;
  icon: React.ReactNode;
  label: string;
  compact?: boolean;
}) {
  const loc = useLocation();
  const active =
    loc.pathname === to || (to !== "/" && loc.pathname.startsWith(to));

  return (
    <Link
      to={to}
      className={cn(
        "group flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm transition-colors",
        active
          ? "text-zinc-900"
          : "text-zinc-500 hover:text-zinc-800"
      )}
    >
      <span
        className={cn(
          "shrink-0 transition-colors",
          active ? "text-zinc-800" : "text-zinc-400 group-hover:text-zinc-600"
        )}
      >
        {icon}
      </span>
      {!compact && (
        <span className={cn("truncate", active && "font-medium")}>{label}</span>
      )}
    </Link>
  );
}

export default function Sidebar({ compact }: { compact?: boolean }) {
  return (
    <div className="space-y-6">
      {/* Rol (uniforme con cards) */}
      <div className="rounded-3xl border border-zinc-200/80 bg-white p-4 shadow-sm">
        <div className="text-sm font-medium capitalize text-zinc-900">
          {mock.me.role}
        </div>
      </div>

      {/* Nav */}
      <nav className="space-y-2">
        <NavItem
          to="/"
          icon={<LayoutDashboard className="h-4 w-4" />}
          label="Dashboard"
          compact={compact}
        />
        <NavItem
          to="/clientes"
          icon={<Users className="h-4 w-4" />}
          label="Clientes"
          compact={compact}
        />
        <NavItem
          to="/documentos"
          icon={<FileText className="h-4 w-4" />}
          label="Documentos"
          compact={compact}
        />
        <NavItem
          to="/procesamiento"
          icon={<Wand2 className="h-4 w-4" />}
          label="Procesamiento"
          compact={compact}
        />
        <NavItem
          to="/kpisscore"
          icon={<BarChart3 className="h-4 w-4" />}
          label="KPIs & Score"
          compact={compact}
        />

        <NavItem
            to="/admin-cuentas"
            icon={<UsersRound className="h-4 w-4" />}
            label="Administración"
            compact={compact}
          />
      </nav>
    </div>
  );
}