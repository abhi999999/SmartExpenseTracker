import {
  doc,
  onSnapshot,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import { db } from './config.js';

export function getCurrentMonthKey(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}

export function subscribeToMonthlyBudget(userId, monthKey, onNext, onError) {
  const budgetId = `${userId}_${monthKey}`;

  return onSnapshot(
    doc(db, 'budgets', budgetId),
    (snapshot) => {
      onNext(snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } : null);
    },
    onError,
  );
}

export async function setMonthlyBudget(userId, monthKey, amount) {
  const budgetId = `${userId}_${monthKey}`;

  await setDoc(
    doc(db, 'budgets', budgetId),
    {
      userId,
      month: monthKey,
      amount: Number(amount),
      updatedAt: serverTimestamp(),
    },
    { merge: true },
  );
}
