"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import { useAccounts } from "@/hooks/useAccounts";
import { Wallet, Plus, Trash2, Edit2, Landmark, Banknote, Landmark as PiggyBank } from "lucide-react";
import { useState } from "react";

export default function AccountsPage() {
    const { accounts, loading, addAccount, deleteAccount } = useAccounts();
    const [isAdding, setIsAdding] = useState(false);
    const [newAccount, setNewAccount] = useState({ name: '', initialBalance: '' as string | number, type: 'bank' });

    const accountIcons: Record<string, any> = {
        bank: Landmark,
        cash: Banknote,
        savings: PiggyBank,
    };

    const handleAdd = async (e: React.FormEvent) => {
        e.preventDefault();
        await addAccount({
            ...newAccount,
            initialBalance: Number(newAccount.initialBalance)
        });
        setIsAdding(false);
        setNewAccount({ name: '', initialBalance: '', type: 'bank' });
    };

    return (
        <ProtectedRoute>
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                <header className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-white lg:text-4xl">Mis Cuentas</h1>
                        <p className="text-gray-400">Gestiona tus bancos, efectivo y ahorros.</p>
                    </div>
                    <button
                        onClick={() => setIsAdding(true)}
                        className="flex items-center gap-2 rounded-2xl bg-blue-500 px-6 py-3 font-bold text-white transition-all hover:bg-blue-600 active:scale-95 shadow-lg shadow-blue-500/20"
                    >
                        <Plus className="h-5 w-5" />
                        Nueva Cuenta
                    </button>
                </header>

                {isAdding && (
                    <div className="glass-card p-6 animate-in zoom-in-95 duration-300">
                        <form onSubmit={handleAdd} className="grid grid-cols-1 gap-4 md:grid-cols-4">
                            <input
                                type="text"
                                placeholder="Nombre (ej. Santander)"
                                className="rounded-xl border border-white/10 bg-white/5 p-4 text-white outline-none focus:border-blue-500/50"
                                value={newAccount.name}
                                onChange={e => setNewAccount({ ...newAccount, name: e.target.value })}
                                required
                            />
                            <input
                                type="number"
                                placeholder="Saldo Inicial"
                                className="rounded-xl border border-white/10 bg-white/5 p-4 text-white outline-none focus:border-blue-500/50"
                                value={newAccount.initialBalance}
                                onChange={e => setNewAccount({ ...newAccount, initialBalance: e.target.value })}
                                required
                            />
                            <select
                                className="rounded-xl border border-white/10 bg-white/5 p-4 text-white outline-none focus:border-blue-500/50"
                                value={newAccount.type}
                                onChange={e => setNewAccount({ ...newAccount, type: e.target.value })}
                            >
                                <option value="bank">Banco</option>
                                <option value="cash">Efectivo</option>
                                <option value="savings">Ahorros</option>
                            </select>
                            <div className="flex gap-2">
                                <button type="submit" className="flex-1 rounded-xl bg-blue-500 font-bold text-white hover:bg-blue-600">Guardar</button>
                                <button type="button" onClick={() => setIsAdding(false)} className="flex-1 rounded-xl bg-white/10 font-bold text-white hover:bg-white/20">Cancelar</button>
                            </div>
                        </form>
                    </div>
                )}

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {accounts.map(account => {
                        const Icon = accountIcons[account.type] || Wallet;
                        return (
                            <div key={account.id} className="glass-card group p-6 transition-all hover:bg-white/10">
                                <div className="flex items-start justify-between">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400">
                                        <Icon className="h-6 w-6" />
                                    </div>
                                    <div className="flex gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                                        <button className="p-2 text-gray-400 hover:text-white"><Edit2 className="h-4 w-4" /></button>
                                        <button onClick={() => deleteAccount(account.id)} className="p-2 text-gray-400 hover:text-red-400"><Trash2 className="h-4 w-4" /></button>
                                    </div>
                                </div>
                                <div className="mt-6">
                                    <h3 className="text-sm font-medium text-gray-400">{account.name}</h3>
                                    <p className="mt-1 text-3xl font-bold text-white">{account.currentBalance.toLocaleString('es-ES')} €</p>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {accounts.length === 0 && !loading && (
                    <div className="flex min-h-[40vh] flex-col items-center justify-center text-center opacity-50">
                        <Wallet className="mb-4 h-16 w-16" />
                        <p className="text-xl font-medium">No hay cuentas registradas</p>
                        <p className="text-sm">Pulsa 'Nueva Cuenta' para empezar.</p>
                    </div>
                )}
            </div>
        </ProtectedRoute>
    );
}
