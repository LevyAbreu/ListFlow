// Tipos para Itens da Lista
export interface Item {
  id: string;
  produto: string;
  categoria: string;
  quantidade: number;
  precoUnitario?: number;
  comprado: boolean;
  preco?: number;
  subtotal?: number;
}

// Interface específica para a lista de detalhes
export interface ItemLista extends Item {
  preco: number;
  subtotal: number;
}

// Interface para Lista
export interface Lista {
  id: string;
  nome: string;
  tipo: string;
  tetoGastos?: number;
  itens: Item[];
}

// Interface para Lista com itens completos
export interface ListaComItens extends Omit<Lista, 'itens'> {
  itens: ItemLista[];
}

// Tipos para Categorias
export type Categoria = 
  | "Supermercado"
  | "Remédios"
  | "Peças de carro"
  | "Eletrodomesticos"
  | "Peças de computador"
  | "Outros";

// Interface para o Modal de Item
export interface ItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (item: Omit<Item, 'id' | 'comprado'>) => void;
  categorias?: string[];
}

// Interface para dados do formulário de item
export interface ItemFormData {
  produto: string;
  categoria: string;
  quantidade: number;
  precoUnitario: number;
}





export interface Item {
  id: string;
  produto: string;
  categoria: string;
  quantidade: number;
  precoUnitario?: number;
  comprado: boolean;
}

export interface Lista {
  id: string;
  nome: string;
  tipo: string;
  tetoGastos?: number;
  itens: Item[];
}