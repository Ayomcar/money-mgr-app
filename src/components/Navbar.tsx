"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Wallet, PieChart, Settings, ArrowLeftRight, PlusCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
    { name: "Inicio", href: "/", icon: Home },
    { name: "Cuentas", href: "/cuentas", icon: Wallet },
    { name: "Categorías", href: "/categorias", icon: Settings },
    { name: "Estadísticas", href: "/estadisticas", icon: PieChart },
];

export function Navbar() {
    const pathname = usePathname();

    return (
        <>
            {/* Sidebar for PC */}
            <aside className="fixed left-0 top-0 hidden h-full w-64 flex-col border-r border-white/10 bg-white/5 backdrop-blur-xl lg:flex">
                <div className="flex items-center gap-2 p-6 text-2xl font-bold tracking-tight text-white">
                    <Wallet className="h-8 w-8 text-blue-400" />
                    <span>MoneyMgr<span className="text-blue-400">+</span></span>
                </div>
                <nav className="flex-1 space-y-2 p-4">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-300 hover:bg-white/10 hover:text-white",
                                pathname === item.href ? "bg-blue-500/20 text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.3)]" : "text-gray-400"
                            )}
                        >
                            <item.icon className="h-5 w-5" />
                            {item.name}
                        </Link>
                    ))}
                </nav>
            </aside>

            {/* Bottom Nav for Mobile */}
            <nav className="fixed bottom-0 left-0 right-0 z-50 flex h-20 items-center justify-around border-t border-white/10 bg-black/40 px-4 pb-2 backdrop-blur-2xl lg:hidden">
                {navItems.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                            "flex flex-col items-center gap-1 transition-all duration-300",
                            pathname === item.href ? "text-blue-400" : "text-gray-500"
                        )}
                    >
                        <item.icon className={cn("h-6 w-6", pathname === item.href && "drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]")} />
                        <span className="text-[10px] font-medium uppercase tracking-wider">{item.name}</span>
                    </Link>
                ))}
            </nav>

        </>
    );
}
