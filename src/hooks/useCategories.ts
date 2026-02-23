"use client";

import { useState, useEffect } from 'react';
import {
    doc,
    onSnapshot,
    updateDoc,
    arrayUnion,
    arrayRemove
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/context/AuthContext';

export interface Category {
    id: string;
    name: string;
    icon: string;
    color: string;
    type: 'expense' | 'income';
}

const DEFAULT_CATEGORIES: Category[] = [
    { id: '1', name: 'Alimentación', icon: 'Utensils', color: '#f87171', type: 'expense' },
    { id: '2', name: 'Transporte', icon: 'Car', color: '#60a5fa', type: 'expense' },
    { id: '3', name: 'Vivienda', icon: 'Home', color: '#fbbf24', type: 'expense' },
    { id: '4', name: 'Salario', icon: 'Briefcase', color: '#34d399', type: 'income' },
];

export const useCategories = () => {
    const { user } = useAuth();
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) {
            setCategories([]);
            setLoading(false);
            return;
        }

        const userRef = doc(db, 'users', user.uid);
        const unsubscribe = onSnapshot(userRef, (snapshot) => {
            if (snapshot.exists() && snapshot.data().categories) {
                setCategories(snapshot.data().categories);
            } else {
                setCategories(DEFAULT_CATEGORIES);
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, [user]);

    const addCategory = async (category: Category) => {
        if (!user) return;
        const userRef = doc(db, 'users', user.uid);
        await updateDoc(userRef, {
            categories: arrayUnion(category)
        });
    };

    const removeCategory = async (category: Category) => {
        if (!user) return;
        const userRef = doc(db, 'users', user.uid);
        await updateDoc(userRef, {
            categories: arrayRemove(category)
        });
    };

    return { categories, loading, addCategory, removeCategory };
};
