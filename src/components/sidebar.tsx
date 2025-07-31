"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  BarChartHorizontal,
  ShieldCheck,
  LineChart,
  Settings,
  Bot,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/icons/logo";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/market-analysis", icon: BarChartHorizontal, label: "Market Analysis" },
  { href: "/risk-assessment", icon: ShieldCheck, label: "Risk Assessment" },
  { href: "/performance", icon: LineChart, label: "Performance" },
  { href: "/settings", icon: Settings, label: "Settings" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-10 hidden w-64 flex-col border-r bg-background sm:flex">
      <nav className="flex flex-col items-center gap-4 px-2 sm:py-5">
        <Link
          href="/dashboard"
          className="group flex h-9 w-full shrink-0 items-center justify-center gap-2 rounded-full bg-primary text-lg font-semibold text-primary-foreground md:h-8 md:text-base"
        >
          <Bot className="h-5 w-5 transition-all group-hover:scale-110" />
          <span className="font-headline">AlgoAce</span>
        </Link>
        <div className="flex-1 w-full">
            <TooltipProvider>
                <div className="flex flex-col gap-2 mt-4">
                    {navItems.map((item) => (
                    <Tooltip key={item.href}>
                        <TooltipTrigger asChild>
                        <Button
                            asChild
                            variant={pathname === item.href ? "secondary" : "ghost"}
                            className="justify-start gap-2"
                        >
                            <Link href={item.href}>
                            <item.icon className="h-5 w-5" />
                            <span className="font-body">{item.label}</span>
                            </Link>
                        </Button>
                        </TooltipTrigger>
                        <TooltipContent side="right">
                        {item.label}
                        </TooltipContent>
                    </Tooltip>
                    ))}
                </div>
            </TooltipProvider>
        </div>
      </nav>
    </aside>
  );
}
