"use client";

import { useState, useEffect } from 'react';
import {
    collection,
    onSnapshot,
    query,
    orderBy,
    addDoc,
    runTransaction,
    doc,
    Timestamp
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/context/AuthContext';

export interface Transaction {
    id: string;
    amount: number;
    type: 'income' | 'expense' | 'transfer';
    accountId: string;
    toAccountId?: string;
    categoryId?: string;
    note?: string;
    date: Timestamp;
}

export const useTransactions = () => {
    const { user } = useAuth();
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) {
            setTransactions([]);
            setLoading(false);
            return;
        }

        const q = query(
            collection(db, `users/${user.uid}/transactions`),
            orderBy('date', 'desc')
        );

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const transData = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            })) as Transaction[];
            setTransactions(transData);
            setLoading(false);
        });

        return () => unsubscribe();
    }, [user]);

    const addTransaction = async (trans: Omit<Transaction, 'id'>) => {
        if (!user) return;

        await runTransaction(db, async (transaction) => {
            const accountRef = doc(db, `users/${user.uid}/accounts`, trans.accountId);
            const accountSnap = await transaction.get(accountRef);

            if (!accountSnap.exists()) throw "Account does not exist!";

            const currentBalance = accountSnap.data().currentBalance;
            let newBalance = currentBalance;

            if (trans.type === 'income') newBalance += trans.amount;
            if (trans.type === 'expense') newBalance -= trans.amount;

            // Handle Transfer Logic
            if (trans.type === 'transfer' && trans.toAccountId) {
                const toAccountRef = doc(db, `users/${user.uid}/accounts`, trans.toAccountId);
                const toAccountSnap = await transaction.get(toAccountRef);

                if (!toAccountSnap.exists()) throw "Target account does not exist!";

                const toBalance = toAccountSnap.data().currentBalance;

                transaction.update(accountRef, { currentBalance: currentBalance - trans.amount });
                transaction.update(toAccountRef, { currentBalance: toBalance + trans.amount });
            } else {
                transaction.update(accountRef, { currentBalance: newBalance });
            }

            const transRef = doc(collection(db, `users/${user.uid}/transactions`));
            transaction.set(transRef, trans);
        });
    };

    return { transactions, loading, addTransaction };
};
