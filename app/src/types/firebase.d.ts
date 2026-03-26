import { Timestamp } from "firebase/firestore";

// Definição para o documento de Lista
export interface ListData {
  id?: string;
  userId: string;
  name: string;
  status: 'aberta' | 'finalizada';
  total: number;
  createdAt: Timestamp;
  updatedAt?: Timestamp;
}

// Definição para o documento de Item dentro da subcoleção
export interface ItemData {
  id?: string;
  name: string;
  category: string;
  price: number;
  quantity: number;
  bought: boolean;
  createdAt: Timestamp;
}

// Tipagem para os dados formatados dos gráficos
export interface MonthlyChartData {
  name: string;
  total: number;
}