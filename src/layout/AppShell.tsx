import React from "react";
import Topbar from "./Topbar";
import Sidebar from "./Sidebar";

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh bg-[#F7F8FA]">
      <Topbar />

      <div className="flex w-full">
        {/* Sidebar */}
        <aside className="hidden w-[280px] shrink-0 border-r border-zinc-200/70 bg-[#F7F8FA] px-6 py-8 md:block">
          <Sidebar />
        </aside>

        {/* Contenido */}
        <main className="flex-1 px-10 py-10">
          <div className="mx-auto w-full max-w-[1200px]">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}