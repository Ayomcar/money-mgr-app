"use client";

import { useAuth } from "@/context/AuthContext";
import { LogIn, ShieldAlert } from "lucide-react";

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
    const { user, loading, login } = useAuth();

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-500 border-t-transparent"></div>
            </div>
        );
    }

    if (!user) {
        return (
            <div className="flex min-h-[70vh] flex-col items-center justify-center text-center">
                <div className="glass-card flex max-w-md flex-col items-center p-12">
                    <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-500/10 text-blue-400">
                        <ShieldAlert className="h-10 w-10" />
                    </div>
                    <h2 className="mb-2 text-2xl font-bold text-white">Acceso Restringido</h2>
                    <p className="mb-8 text-gray-400">
                        Esta aplicación es de uso privado. Por favor, inicia sesión para continuar.
                    </p>
                    <button
                        onClick={login}
                        className="flex items-center gap-2 rounded-2xl bg-blue-500 px-8 py-4 font-bold text-white shadow-lg shadow-blue-500/20 transition-all hover:bg-blue-600 active:scale-95"
                    >
                        <LogIn className="h-5 w-5" />
                        Entrar con Google
                    </button>
                </div>
            </div>
        );
    }

    // Check if user is one of the allowed accounts
    const allowedEmails = [
        process.env.NEXT_PUBLIC_ALLOWED_EMAIL_1,
        process.env.NEXT_PUBLIC_ALLOWED_EMAIL_2
    ];

    if (allowedEmails.length > 0 && user.email) {
        const isAllowed = allowedEmails.some(email =>
            email && email.toLowerCase() === user.email?.toLowerCase()
        );
        if (!isAllowed) {
            return (
                <div className="flex min-h-[70vh] flex-col items-center justify-center text-center">
                    <div className="glass-card flex max-w-md flex-col items-center p-12 border-red-500/20">
                        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-red-500/10 text-red-400">
                            <ShieldAlert className="h-10 w-10" />
                        </div>
                        <h2 className="mb-2 text-2xl font-bold text-white">Usuario No Autorizado</h2>
                        <p className="mb-8 text-gray-400">
                            Tu cuenta ({user.email}) no tiene permisos para acceder a estos datos.
                        </p>
                    </div>
                </div>
            );
        }
    }

    return <>{children}</>;
}
