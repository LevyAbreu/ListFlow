import { listService } from "./src/services/listService";
import { itemService } from "./src/services/itemService";

export const runTest = async () => {
  console.log("🚀 Iniciando teste do Firebase...");
  
  try {
    // 1. Testa criação de lista
    const listId = await listService.createList("user_teste_123", "Lista de Churrasco");
    console.log("✅ Lista criada com ID:", listId);

    // 2. Testa adição de itens
    await itemService.addItem(listId, {
      name: "Picanha",
      quantity: 2,
      price: 85.90,
      category: "Carnes"
    });
    console.log("✅ Item adicionado com sucesso!");

  } catch (e) {
    console.error("❌ Falha no teste:", e);
  }
};