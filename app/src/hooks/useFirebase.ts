import { useState, useEffect } from 'react';
import { db } from '../lib/firebase';
import { collection, query, where, onSnapshot, orderBy } from 'firebase/firestore';
import { ListData, ItemData } from '../types/firebase';

export const useFirebase = (userId: string) => {
  const [lists, setLists] = useState<ListData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) return;

    // Query para buscar listas do usuário logado
    const q = query(
      collection(db, "lists"),
      where("userId", "==", userId),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const listsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as ListData[];
      
      setLists(listsData);
      setLoading(false);
    }, (error) => {
      console.error("Erro ao sincronizar listas:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [userId]);

  return { lists, loading };
};