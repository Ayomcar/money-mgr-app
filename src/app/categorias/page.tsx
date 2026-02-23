"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import { useCategories, Category } from "@/hooks/useCategories";
import {
    Plus,
    Trash2,
    Edit2,
    Utensils,
    Car,
    Home as HomeIcon,
    Briefcase,
    ShoppingBag,
    Plane,
    Heart,
    Settings
} from "lucide-react";
import React, { useState } from "react";

const ICON_MAP: Record<string, any> = {
    Utensils,
    Car,
    Home: HomeIcon,
    Briefcase,
    ShoppingBag,
    Plane,
    Heart,
    Settings
};

export default function CategoriesPage() {
    const { categories, loading, addCategory, removeCategory } = useCategories();
    const [isAdding, setIsAdding] = useState(false);
    const [newCat, setNewCat] = useState<Omit<Category, 'id'>>({
        name: '',
        icon: 'Settings',
        color: '#3b82f6',
        type: 'expense'
    });

    const handleAdd = async (e: React.FormEvent) => {
        e.preventDefault();
        const id = Date.now().toString();
        await addCategory({ ...newCat, id });
        setIsAdding(false);
        setNewCat({ name: '', icon: 'Settings', color: '#3b82f6', type: 'expense' });
    };

    return (
        <ProtectedRoute>
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                <header className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-white lg:text-4xl">Categorías</h1>
                        <p className="text-gray-400">Personaliza tus fuentes de ingreso y tipos de gasto.</p>
                    </div>
                    <button
                        onClick={() => setIsAdding(true)}
                        className="flex items-center gap-2 rounded-2xl bg-blue-500 px-6 py-3 font-bold text-white transition-all hover:bg-blue-600 active:scale-95 shadow-lg shadow-blue-500/20"
                    >
                        <Plus className="h-5 w-5" />
                        Nueva Categoría
                    </button>
                </header>

                {isAdding && (
                    <div className="glass-card p-6 animate-in zoom-in-95 duration-300">
                        <form onSubmit={handleAdd} className="space-y-6">
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                                <input
                                    type="text"
                                    placeholder="Nombre (ej. Supermercado)"
                                    className="rounded-xl border border-white/10 bg-white/5 p-4 text-white outline-none focus:border-blue-500/50"
                                    value={newCat.name}
                                    onChange={e => setNewCat({ ...newCat, name: e.target.value })}
                                    required
                                />
                                <select
                                    className="rounded-xl border border-white/10 bg-white/5 p-4 text-white outline-none focus:border-blue-500/50"
                                    value={newCat.type}
                                    onChange={e => setNewCat({ ...newCat, type: e.target.value as 'expense' | 'income' })}
                                >
                                    <option value="expense">Gasto</option>
                                    <option value="income">Ingreso</option>
                                </select>
                                <div className="flex gap-2">
                                    <button type="submit" className="flex-1 rounded-xl bg-blue-500 font-bold text-white hover:bg-blue-600">Guardar</button>
                                    <button type="button" onClick={() => setIsAdding(false)} className="flex-1 rounded-xl bg-white/10 font-bold text-white hover:bg-white/20">Cancelar</button>
                                </div>
                            </div>

                            <div>
                                <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-500">Icono</label>
                                <div className="flex flex-wrap gap-2">
                                    {Object.keys(ICON_MAP).map(iconName => (
                                        <button
                                            key={iconName}
                                            type="button"
                                            onClick={() => setNewCat({ ...newCat, icon: iconName })}
                                            className={`flex h-12 w-12 items-center justify-center rounded-xl transition-all ${newCat.icon === iconName ? 'bg-blue-500 text-white' : 'bg-white/5 text-gray-400 hover:bg-white/10'
                                                }`}
                                        >
                                            {(() => {
                                                const Icon = ICON_MAP[iconName];
                                                return <Icon className="h-6 w-6" />;
                                            })()}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </form>
                    </div>
                )}

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {categories.map(category => {
                        const Icon = ICON_MAP[category.icon] || Settings;
                        return (
                            <div key={category.id} className="glass-card group flex items-center justify-between p-6 transition-all hover:bg-white/10">
                                <div className="flex items-center gap-4">
                                    <div
                                        className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5"
                                        style={{ color: category.color }}
                                    >
                                        <Icon className="h-7 w-7" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-white">{category.name}</h3>
                                        <span className={`text-xs font-medium uppercase tracking-wider ${category.type === 'income' ? 'text-green-400' : 'text-red-400'
                                            }`}>
                                            {category.type === 'income' ? 'Ingreso' : 'Gasto'}
                                        </span>
                                    </div>
                                </div>
                                <div className="flex gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                                    <button onClick={() => removeCategory(category)} className="p-2 text-gray-400 hover:text-red-400">
                                        <Trash2 className="h-5 w-5" />
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </ProtectedRoute>
    );
}
