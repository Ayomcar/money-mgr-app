"use client";

import { useState, useEffect } from 'react';
import {
    collection,
    onSnapshot,
    query,
    addDoc,
    updateDoc,
    doc,
    deleteDoc,
    Timestamp
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/context/AuthContext';

export interface Account {
    id: string;
    name: string;
    initialBalance: number;
    currentBalance: number;
    type: string;
    createdAt: Timestamp;
}

export const useAccounts = () => {
    const { user } = useAuth();
    const [accounts, setAccounts] = useState<Account[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) {
            setAccounts([]);
            setLoading(false);
            return;
        }

        const q = query(collection(db, `users/${user.uid}/accounts`));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const accountsData = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            })) as Account[];
            setAccounts(accountsData);
            setLoading(false);
        });

        return () => unsubscribe();
    }, [user]);

    const addAccount = async (account: Omit<Account, 'id' | 'createdAt' | 'currentBalance'>) => {
        if (!user) return;
        await addDoc(collection(db, `users/${user.uid}/accounts`), {
            ...account,
            currentBalance: account.initialBalance,
            createdAt: Timestamp.now()
        });
    };

    const updateAccount = async (id: string, data: Partial<Account>) => {
        if (!user) return;
        await updateDoc(doc(db, `users/${user.uid}/accounts`, id), data);
    };

    const deleteAccount = async (id: string) => {
        if (!user) return;
        await deleteDoc(doc(db, `users/${user.uid}/accounts`, id));
    };

    return { accounts, loading, addAccount, updateAccount, deleteAccount };
};
