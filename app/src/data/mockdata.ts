// src/data/mockData.js

export const currentUser = {
  name: "Levy Abreu",
  role: "Premium User",
  avatar: "LA",
  email: "levy@exemplo.com"
};

export const categoriasPredefinidas = [
  "Supermercado",
  "Remédios",
  "Peças de carro",
  "Eletrodomesticos",
  "Peças de computador",
  "Outros"
];

export const itemCategories = [
  "Alimentação",
  "Limpeza",
  "Bebidas",
  "Carnes",
  "Padaria",
  "Higiene",
  "Eletrônicos",
  "Ferramentas"
];

export const mockListas = [
  {
    id: "1",
    nome: "Rancho Mensal",
    tipo: "Supermercado",
    tetoGastos: 1200.00, // Aumentei o teto
    itens: [
      {
        id: "i1",
        produto: "Arroz 5kg",
        categoria: "Alimentação",
        quantidade: 4, // Aumentei quantidade
        precoUnitario: 28.90, // Aumentei preço
        comprado: true
      },
      {
        id: "i2",
        produto: "Leite Integral",
        categoria: "Bebidas",
        quantidade: 24, // Mais leite
        precoUnitario: 6.50, // Preço maior
        comprado: true // Agora está comprado
      },
      {
        id: "i3",
        produto: "Picanha",
        categoria: "Carnes",
        quantidade: 2.5, // Mais carne
        precoUnitario: 99.90, // Mais caro
        comprado: true
      },
      {
        id: "i9", // Novo item
        produto: "Cerveja Pilsen",
        categoria: "Bebidas",
        quantidade: 12,
        precoUnitario: 4.50,
        comprado: true
      },
      {
        id: "i10", // Novo item
        produto: "Pão de Forma",
        categoria: "Padaria",
        quantidade: 3,
        precoUnitario: 12.90,
        comprado: false
      }
    ]
  },
  {
    id: "2",
    nome: "Upgrade PC Gamer",
    tipo: "Peças de computador",
    tetoGastos: 5000.00, // Aumentei o teto
    itens: [
      {
        id: "i4",
        produto: "Memória RAM 32GB", // Upgrade
        categoria: "Eletrônicos",
        quantidade: 2,
        precoUnitario: 450.00, // Mais caro
        comprado: true
      },
      {
        id: "i5",
        produto: "Placa de Vídeo RTX 4060", // Modelo específico
        categoria: "Eletrônicos",
        quantidade: 1,
        precoUnitario: 2100.00, // Preço realista
        comprado: true // Agora comprado
      },
      {
        id: "i11", // Novo item
        produto: "SSD NVMe 1TB",
        categoria: "Eletrônicos",
        quantidade: 1,
        precoUnitario: 380.00,
        comprado: false
      }
    ]
  },
  {
    id: "3",
    nome: "Manutenção Gol G6",
    tipo: "Peças de carro",
    tetoGastos: 800.00, // Aumentei o teto
    itens: [
      {
        id: "i6",
        produto: "Óleo 5W40",
        categoria: "Ferramentas",
        quantidade: 6, // Mais óleo
        precoUnitario: 42.00,
        comprado: true
      },
      {
        id: "i7",
        produto: "Filtro de Óleo",
        categoria: "Ferramentas",
        quantidade: 2, // Mais filtros
        precoUnitario: 32.00,
        comprado: true
      },
      {
        id: "i8",
        produto: "Pastilha de Freio",
        categoria: "Ferramentas",
        quantidade: 2, // Mais pastilhas
        precoUnitario: 165.00,
        comprado: false
      },
      {
        id: "i12", // Novo item
        produto: "Velas de Ignição",
        categoria: "Ferramentas",
        quantidade: 4,
        precoUnitario: 45.00,
        comprado: false
      }
    ]
  },
  {
    id: "4", // NOVA LISTA
    nome: "Feira da Semana",
    tipo: "Supermercado",
    tetoGastos: 300.00,
    itens: [
      {
        id: "i13",
        produto: "Banana Prata",
        categoria: "Alimentação",
        quantidade: 12,
        precoUnitario: 1.50,
        comprado: true
      },
      {
        id: "i14",
        produto: "Maçã Gala",
        categoria: "Alimentação",
        quantidade: 6,
        precoUnitario: 2.80,
        comprado: true
      },
      {
        id: "i15",
        produto: "Detergente",
        categoria: "Limpeza",
        quantidade: 3,
        precoUnitario: 3.50,
        comprado: false
      }
    ]
  }
];