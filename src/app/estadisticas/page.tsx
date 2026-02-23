"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import { useTransactions } from "@/hooks/useTransactions";
import { useCategories } from "@/hooks/useCategories";
import { useMemo } from "react";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
    PointElement,
    LineElement,
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
    PointElement,
    LineElement
);

export default function EstadisticasPage() {
    const { transactions, loading: loadingTrans } = useTransactions();
    const { categories, loading: loadingCats } = useCategories();

    const chartData = useMemo(() => {
        // 1. Data for Expenses by Category (Doughnut)
        const expenseTrans = transactions.filter(t => t.type === 'expense');
        const categoryTotals: Record<string, number> = {};

        expenseTrans.forEach(t => {
            const category = categories.find(c => c.id === t.categoryId);
            const name = category ? category.name : 'Sin Categoría';
            categoryTotals[name] = (categoryTotals[name] || 0) + t.amount;
        });

        const doughnutData = {
            labels: Object.keys(categoryTotals),
            datasets: [
                {
                    data: Object.values(categoryTotals),
                    backgroundColor: [
                        'rgba(59, 130, 246, 0.6)',
                        'rgba(239, 68, 68, 0.6)',
                        'rgba(34, 197, 94, 0.6)',
                        'rgba(245, 158, 11, 0.6)',
                        'rgba(168, 85, 247, 0.6)',
                        'rgba(236, 72, 153, 0.6)',
                    ],
                    borderColor: 'rgba(255, 255, 255, 0.1)',
                    borderWidth: 1,
                },
            ],
        };

        // 2. Data for Income vs Expenses (Bar)
        const incomeTotal = transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
        const expenseTotal = transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);

        const barData = {
            labels: ['Ingresos', 'Gastos'],
            datasets: [
                {
                    label: 'Monto Total (€)',
                    data: [incomeTotal, expenseTotal],
                    backgroundColor: [
                        'rgba(34, 197, 94, 0.4)',
                        'rgba(239, 68, 68, 0.4)',
                    ],
                    borderColor: [
                        'rgba(34, 197, 94, 1)',
                        'rgba(239, 68, 68, 1)',
                    ],
                    borderWidth: 1,
                    borderRadius: 12,
                },
            ],
        };

        return { doughnutData, barData };
    }, [transactions, categories]);

    if (loadingTrans || loadingCats) {
        return (
            <div className="flex min-h-[70vh] items-center justify-center">
                <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-500 border-t-transparent"></div>
            </div>
        );
    }

    return (
        <ProtectedRoute>
            <div className="space-y-8 animate-in fade-in duration-700">
                <header>
                    <h1 className="text-3xl font-bold tracking-tight text-white lg:text-4xl">Estadísticas</h1>
                    <p className="text-gray-400">Análisis visual de vuestros movimientos financieros.</p>
                </header>

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                    {/* Expenses by Category */}
                    <div className="glass-card p-8">
                        <h2 className="mb-6 text-xl font-bold text-white">Gastos por Categoría</h2>
                        <div className="aspect-square max-h-[400px] flex items-center justify-center">
                            {Object.keys(chartData.doughnutData.labels).length > 0 ? (
                                <Doughnut
                                    data={chartData.doughnutData}
                                    options={{
                                        plugins: {
                                            legend: {
                                                position: 'bottom',
                                                labels: { color: '#9ca3af', usePointStyle: true, padding: 20 }
                                            }
                                        }
                                    }}
                                />
                            ) : (
                                <p className="text-gray-500 italic">No hay gastos registrados para graficar.</p>
                            )}
                        </div>
                    </div>

                    {/* Income vs Expenses */}
                    <div className="glass-card p-8">
                        <h2 className="mb-6 text-xl font-bold text-white">Resumen General</h2>
                        <div className="aspect-video flex items-center justify-center">
                            <Bar
                                data={chartData.barData}
                                options={{
                                    responsive: true,
                                    plugins: {
                                        legend: { display: false },
                                    },
                                    scales: {
                                        y: {
                                            beginAtZero: true,
                                            grid: { color: 'rgba(255, 255, 255, 0.05)' },
                                            ticks: { color: '#9ca3af' }
                                        },
                                        x: {
                                            grid: { display: false },
                                            ticks: { color: '#9ca3af' }
                                        }
                                    }
                                }}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </ProtectedRoute>
    );
}
