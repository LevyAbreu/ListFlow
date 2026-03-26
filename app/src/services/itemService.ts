import { db } from "../lib/firebase";
import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  serverTimestamp 
} from "firebase/firestore";

// Lógica para os itens da tabela
export const itemService = {
  // Adicionar item à subcoleção da lista
  async addItem(listId: string, item: { name: string; quantity: number; price: number; category: string }) {
    const itemsRef = collection(db, "lists", listId, "items");
    const docRef = await addDoc(itemsRef, {
      ...item,
      bought: false,
      createdAt: serverTimestamp()
    });
    return docRef.id;
  },

  // Alternar status de "comprado" (essencial para a UX mobile)
  async toggleItemStatus(listId: string, itemId: string, currentStatus: boolean) {
    const itemRef = doc(db, "lists", listId, "items", itemId);
    await updateDoc(itemRef, {
      bought: !currentStatus,
      updatedAt: serverTimestamp()
    });
  },

  // Atualizar valores para o ranking de gastos
  async updateItem(listId: string, itemId: string, updates: Partial<{ quantity: number; price: number }>) {
    const itemRef = doc(db, "lists", listId, "items", itemId);
    await updateDoc(itemRef, {
      ...updates,
      updatedAt: serverTimestamp()
    });
  }
};