import type { ReactNode } from "react";
import { Sidebar } from "@/components/sidebar";
import { MobileSidebar } from "@/components/mobile-sidebar";
import { AutoTraderProvider } from "@/context/auto-trader-context";

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <AutoTraderProvider>
      <div className="flex min-h-screen w-full">
        <Sidebar />
        <div className="flex flex-1 flex-col sm:pl-64">
          <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background px-4 sm:hidden">
              <MobileSidebar />
          </header>
          <main className="flex flex-1 flex-col gap-4 p-4">
              {children}
          </main>
        </div>
      </div>
    </AutoTraderProvider>
  );
}
