import type { ReactNode } from "react";
import { Sidebar } from "@/components/sidebar";

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen w-full">
      <Sidebar />
      <main className="flex flex-1 flex-col gap-4 p-4 sm:pl-64">
        {children}
      </main>
    </div>
  );
}
