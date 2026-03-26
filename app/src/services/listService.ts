import { db } from "../lib/firebase";
import { 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  where, 
  serverTimestamp,
  doc,
  updateDoc 
} from "firebase/firestore";

// Interface baseada na lógica de relatórios atual
export const listService = {
  // Criar nova lista
  async createList(userId: string, name: string) {
    const docRef = await addDoc(collection(db, "lists"), {
      userId,
      name,
      status: "aberta",
      total: 0,
      createdAt: serverTimestamp(),
    });
    return docRef.id;
  },

  // Buscar todas as listas do usuário
  async getUserLists(userId: string) {
    const q = query(collection(db, "lists"), where("userId", "==", userId));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  },

  // Finalizar lista para impactar os relatórios
  async finalizeList(listId: string, finalTotal: number) {
    const listRef = doc(db, "lists", listId);
    await updateDoc(listRef, {
      status: "finalizada",
      total: finalTotal,
      updatedAt: serverTimestamp()
    });
  }
};