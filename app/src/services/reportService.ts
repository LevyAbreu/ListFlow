import { db } from "../lib/firebase";
import { 
  collection, 
  getDocs, 
  query, 
  where, 
  orderBy 
} from "firebase/firestore";
import { ListData } from "../types/firebase";

export const reportService = {
  // Busca dados para o gráfico de evolução mensal
  async getMonthlyEvolution(userId: string) {
    const listsRef = collection(db, "lists");
    const q = query(
      listsRef, 
      where("userId", "==", userId),
      where("status", "==", "finalizada"),
      orderBy("createdAt", "asc")
    );

    const querySnapshot = await getDocs(q);
    const data = querySnapshot.docs.map(doc => doc.data() as ListData);

    // Agrupa totais por mês para o Recharts
    const months = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];
    const evolution = months.map(month => ({ name: month, total: 0 }));

    data.forEach(list => {
      const date = list.createdAt.toDate();
      const monthIndex = date.getMonth();
      evolution[monthIndex].total += list.total;
    });

    return evolution;
  },

  // Busca os itens que mais pesam no bolso para o ranking
  async getTopSpendingItems(userId: string, limitCount: number = 5) {
    // Nota: Em uma escala maior, o ideal seria uma coleção agregada.
    // Para o MVP, buscamos as listas e somamos os itens.
    const listsRef = collection(db, "lists");
    const q = query(listsRef, where("userId", "==", userId), where("status", "==", "finalizada"));
    const listsSnapshot = await getDocs(q);
    
    const allItems: any[] = [];
    
    for (const listDoc of listsSnapshot.docs) {
      const itemsSnapshot = await getDocs(collection(db, "lists", listDoc.id, "items"));
      itemsSnapshot.forEach(itemDoc => {
        allItems.push({ id: itemDoc.id, ...itemDoc.data() });
      });
    }

    // Lógica de agrupamento e ordenação idêntica ao seu mock atual
    return allItems
      .sort((a, b) => (b.price * b.quantity) - (a.price * a.quantity))
      .slice(0, limitCount);
  }
};