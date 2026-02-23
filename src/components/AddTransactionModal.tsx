"use client";

import { useState } from "react";
import { Plus, X, ArrowUpCircle, ArrowDownCircle, Info, ArrowLeftRight } from "lucide-react";
import { useAccounts } from "@/hooks/useAccounts";
import { useCategories } from "@/hooks/useCategories";
import { useTransactions } from "@/hooks/useTransactions";
import { Timestamp } from "firebase/firestore";

export default function AddTransactionModal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
    const { accounts } = useAccounts();
    const { categories } = useCategories();
    const { addTransaction } = useTransactions();

    const [formData, setFormData] = useState({
        amount: '',
        type: 'expense' as 'expense' | 'income' | 'transfer',
        accountId: '',
        toAccountId: '',
        categoryId: '',
        date: new Date().toISOString().split('T')[0],
        note: ''
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (isSubmitting) return;

        setIsSubmitting(true);
        try {
            await addTransaction({
                ...formData,
                amount: Number(formData.amount),
                date: Timestamp.fromDate(new Date(formData.date))
            });
            onClose();
            setFormData({
                amount: '',
                type: 'expense',
                accountId: '',
                toAccountId: '',
                categoryId: '',
                date: new Date().toISOString().split('T')[0],
                note: ''
            });
        } catch (error) {
            console.error("Error adding transaction:", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const filteredCategories = categories.filter(c => c.type === formData.type);

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="glass-card w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-300">
                <header className="flex items-center justify-between border-b border-white/10 p-6">
                    <h2 className="text-xl font-bold text-white">Nuevo Movimiento</h2>
                    <button onClick={onClose} className="rounded-xl p-2 text-gray-400 hover:bg-white/10 hover:text-white">
                        <X className="h-6 w-6" />
                    </button>
                </header>

                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    {/* Type Selector */}
                    <div className="flex gap-2 rounded-2xl bg-white/5 p-1.5 border border-white/5">
                        <button
                            type="button"
                            onClick={() => setFormData({ ...formData, type: 'expense', categoryId: '' })}
                            className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-3 font-bold transition-all ${formData.type === 'expense' ? 'bg-red-500 text-white shadow-lg shadow-red-500/20' : 'text-gray-400 hover:text-white'
                                }`}
                        >
                            <ArrowDownCircle className="h-5 w-5" />
                            Gasto
                        </button>
                        <button
                            type="button"
                            onClick={() => setFormData({ ...formData, type: 'income', categoryId: '' })}
                            className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-3 font-bold transition-all ${formData.type === 'income' ? 'bg-green-500 text-white shadow-lg shadow-green-500/20' : 'text-gray-400 hover:text-white'
                                }`}
                        >
                            <ArrowUpCircle className="h-5 w-5" />
                            Ingreso
                        </button>
                        <button
                            type="button"
                            onClick={() => setFormData({ ...formData, type: 'transfer', categoryId: '' })}
                            className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-3 font-bold transition-all ${formData.type === 'transfer' ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/20' : 'text-gray-400 hover:text-white'
                                }`}
                        >
                            <ArrowLeftRight className="h-5 w-5" />
                            Traspaso
                        </button>
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        {/* Amount */}
                        <div className="md:col-span-2">
                            <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Monto (€)</label>
                            <input
                                type="number"
                                step="0.01"
                                placeholder="0.00"
                                className="mt-1 w-full rounded-2xl border border-white/10 bg-white/5 p-5 text-3xl font-bold text-white outline-none focus:border-blue-500/50"
                                value={formData.amount}
                                onChange={e => setFormData({ ...formData, amount: e.target.value })}
                                required
                                autoFocus
                            />
                        </div>

                        {/* Account Origen (or primary account) */}
                        <div>
                            <label className="text-xs font-bold uppercase tracking-wider text-gray-500">
                                {formData.type === 'transfer' ? 'Cuenta Origen' : 'Cuenta'}
                            </label>
                            <select
                                className="mt-1 w-full rounded-2xl border border-white/10 bg-white/5 p-4 text-white outline-none focus:border-blue-500/50"
                                value={formData.accountId}
                                onChange={e => setFormData({ ...formData, accountId: e.target.value })}
                                required
                            >
                                <option value="" disabled>Selecciona cuenta</option>
                                {accounts.map(acc => (
                                    <option key={acc.id} value={acc.id} disabled={formData.type === 'transfer' && acc.id === formData.toAccountId}>
                                        {acc.name} ({acc.currentBalance}€)
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Account Destino (Only for Transfer) */}
                        {formData.type === 'transfer' && (
                            <div>
                                <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Cuenta Destino</label>
                                <select
                                    className="mt-1 w-full rounded-2xl border border-white/10 bg-white/5 p-4 text-white outline-none focus:border-blue-500/50"
                                    value={formData.toAccountId}
                                    onChange={e => setFormData({ ...formData, toAccountId: e.target.value })}
                                    required
                                >
                                    <option value="" disabled>Selecciona destino</option>
                                    {accounts.map(acc => (
                                        <option key={acc.id} value={acc.id} disabled={acc.id === formData.accountId}>
                                            {acc.name} ({acc.currentBalance}€)
                                        </option>
                                    ))}
                                </select>
                            </div>
                        )}

                        {/* Category (Hidden for Transfer) */}
                        {formData.type !== 'transfer' && (
                            <div>
                                <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Categoría</label>
                                <select
                                    className="mt-1 w-full rounded-2xl border border-white/10 bg-white/5 p-4 text-white outline-none focus:border-blue-500/50"
                                    value={formData.categoryId}
                                    onChange={e => setFormData({ ...formData, categoryId: e.target.value })}
                                    required
                                >
                                    <option value="" disabled>Selecciona categoría</option>
                                    {filteredCategories.map(cat => (
                                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                                    ))}
                                </select>
                            </div>
                        )}

                        {/* Date */}
                        <div>
                            <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Fecha</label>
                            <input
                                type="date"
                                className="mt-1 w-full rounded-2xl border border-white/10 bg-white/5 p-4 text-white outline-none focus:border-blue-500/50"
                                value={formData.date}
                                onChange={e => setFormData({ ...formData, date: e.target.value })}
                                required
                            />
                        </div>

                        {/* Note */}
                        <div>
                            <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Nota (Opcional)</label>
                            <input
                                type="text"
                                placeholder="Ej. Cena con amigos"
                                className="mt-1 w-full rounded-2xl border border-white/10 bg-white/5 p-4 text-white outline-none focus:border-blue-500/50"
                                value={formData.note}
                                onChange={e => setFormData({ ...formData, note: e.target.value })}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-500 py-4 font-bold text-white shadow-xl shadow-blue-500/20 transition-all hover:bg-blue-600 active:scale-95 disabled:opacity-50"
                    >
                        {isSubmitting ? 'Guardando...' : 'Guardar Movimiento'}
                    </button>
                </form>
            </div>
        </div>
    );
}
