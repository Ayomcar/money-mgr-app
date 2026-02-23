"use client";

import { Wallet, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight, CreditCard } from "lucide-react";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useAccounts } from "@/hooks/useAccounts";
import { useTransactions } from "@/hooks/useTransactions";
import { useMemo } from "react";

export default function Home() {
  const { accounts, loading: loadingAccounts } = useAccounts();
  const { transactions, loading: loadingTrans } = useTransactions();

  const stats = useMemo(() => {
    const netWorth = accounts.reduce((acc, curr) => acc + curr.currentBalance, 0);

    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    const monthTrans = transactions.filter(t => {
      const d = t.date.toDate();
      return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
    });

    const income = monthTrans
      .filter(t => t.type === 'income')
      .reduce((acc, curr) => acc + curr.amount, 0);

    const expenses = monthTrans
      .filter(t => t.type === 'expense')
      .reduce((acc, curr) => acc + curr.amount, 0);

    return { netWorth, income, expenses, accountsCount: accounts.length };
  }, [accounts, transactions]);

  if (loadingAccounts || loadingTrans) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-500 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <ProtectedRoute>
      <div className="space-y-8 animate-in fade-in duration-700">
        {/* Header section */}
        <header className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight text-white lg:text-4xl">
            Hola, <span className="text-blue-400">Familia</span> 👋
          </h1>
          <p className="text-gray-400">Aquí tienes el resumen de vuestras finanzas hoy.</p>
        </header>

        {/* Hero Stats (Net Worth) */}
        <div className="glass-card flex flex-col items-center justify-center p-8 text-center lg:p-12">
          <span className="text-sm font-medium uppercase tracking-[0.2em] text-blue-400/80">Patrimonio Total</span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-5xl font-extrabold tracking-tighter text-white lg:text-7xl">
              {stats.netWorth.toLocaleString('es-ES')}
            </span>
            <span className="text-2xl font-bold text-gray-500 lg:text-3xl">€</span>
          </div>
          <div className="mt-6 flex items-center gap-2 rounded-full bg-green-500/10 px-4 py-1.5 text-sm font-medium text-green-400 border border-green-500/20">
            <TrendingUp className="h-4 w-4" />
            <span>Sincronizado en tiempo real</span>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {/* Income Card */}
          <div className="glass-card group flex items-center gap-4 p-6 transition-all hover:bg-white/10">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-500/20 text-green-400">
              <TrendingUp className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-400">Ingresos (Mes)</p>
              <p className="text-xl font-bold text-white tracking-tight">
                {stats.income.toLocaleString('es-ES')} €
              </p>
            </div>
            <div className="ml-auto opacity-0 transition-opacity group-hover:opacity-100">
              <ArrowUpRight className="h-5 w-5 text-green-400" />
            </div>
          </div>

          {/* Expense Card */}
          <div className="glass-card group flex items-center gap-4 p-6 transition-all hover:bg-white/10">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-500/20 text-red-400">
              <TrendingDown className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-400">Gastos (Mes)</p>
              <p className="text-xl font-bold text-white tracking-tight">
                {stats.expenses.toLocaleString('es-ES')} €
              </p>
            </div>
            <div className="ml-auto opacity-0 transition-opacity group-hover:opacity-100">
              <ArrowDownRight className="h-5 w-5 text-red-400" />
            </div>
          </div>

          {/* Savings/Accounts Card */}
          <div className="glass-card group flex items-center gap-4 p-6 transition-all hover:bg-white/10">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/20 text-blue-400">
              <CreditCard className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-400">Cuentas Activas</p>
              <p className="text-xl font-bold text-white tracking-tight">{stats.accountsCount} Cuentas</p>
            </div>
            <div className="ml-auto opacity-20 group-hover:opacity-100 transition-opacity">
              <Wallet className="h-5 w-5 text-blue-400" />
            </div>
          </div>
        </div>

        {/* Chart & Recent Activity */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="glass-card flex min-h-[300px] flex-col items-center justify-center p-8">
            <p className="text-gray-500 italic">Visualización de Gastos por Categoría...</p>
          </div>
          <div className="glass-card flex min-h-[300px] flex-col items-center justify-center p-8">
            <p className="text-gray-500 italic">Últimos Movimientos...</p>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
