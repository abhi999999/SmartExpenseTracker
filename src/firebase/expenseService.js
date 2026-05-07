import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db } from './config.js';
import { categorizeExpense } from '../utils/categorizeExpense.js';

const expensesRef = collection(db, 'expenses');

export function subscribeToUserExpenses(userId, onNext, onError) {
  const q = query(expensesRef, where('userId', '==', userId));

  return onSnapshot(
    q,
    (snapshot) => {
      const expenses = snapshot.docs
        .map((expenseDoc) => ({
          id: expenseDoc.id,
          ...expenseDoc.data(),
        }))
        .sort((first, second) => second.date.localeCompare(first.date));
      onNext(expenses);
    },
    onError,
  );
}

export async function addExpense(userId, expense) {
  const description = expense.description.trim();

  await addDoc(expensesRef, {
    userId,
    amount: Number(expense.amount),
    description,
    category: categorizeExpense(description),
    date: expense.date,
    createdAt: serverTimestamp(),
  });
}

export async function updateExpense(expenseId, expense) {
  const description = expense.description.trim();

  await updateDoc(doc(db, 'expenses', expenseId), {
    amount: Number(expense.amount),
    description,
    category: categorizeExpense(description),
    date: expense.date,
  });
}

export async function deleteExpense(expenseId) {
  await deleteDoc(doc(db, 'expenses', expenseId));
}
