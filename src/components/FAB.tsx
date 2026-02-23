"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import AddTransactionModal from "./AddTransactionModal";
import { useAuth } from "@/context/AuthContext";

export default function FAB() {
    const [isOpen, setIsOpen] = useState(false);
    const { user } = useAuth();

    if (!user) return null;

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className="fixed bottom-24 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-blue-500 text-white shadow-2xl shadow-blue-500/40 transition-all hover:scale-110 hover:bg-blue-600 active:scale-90 md:bottom-10 md:right-10"
                aria-label="Añadir Movimiento"
            >
                <Plus className="h-8 w-8 transition-transform group-hover:rotate-90" />
            </button>

            <AddTransactionModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
        </>
    );
}
