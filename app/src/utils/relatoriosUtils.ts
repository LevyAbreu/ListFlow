import { mockListas } from "@/src/data/mockdata";
import { Lista } from "@/src/types";

// Calcular estatísticas gerais
export function calcularEstatisticas() {
  const todasListas = mockListas as Lista[];
  
  // Listas concluídas (itens comprados vs totais)
  const listasFinalizadas = todasListas.filter(lista => {
    const itensComprados = lista.itens.filter(item => item.comprado).length;
    return itensComprados === lista.itens.length;
  });

  // Calcular gasto total (soma de todos os itens comprados)
  const gastoTotal = todasListas.reduce((total, lista) => {
    const totalLista = lista.itens
      .filter(item => item.comprado)
      .reduce((soma, item) => soma + (item.precoUnitario || 0) * item.quantidade, 0);
    return total + totalLista;
  }, 0);

  // Calcular economia total (soma de tetoGastos - totalGasto para listas com teto)
  const economia = todasListas.reduce((total, lista) => {
    if (lista.tetoGastos) {
      const totalGasto = lista.itens
        .reduce((soma, item) => soma + (item.precoUnitario || 0) * item.quantidade, 0);
      if (totalGasto < lista.tetoGastos) {
        return total + (lista.tetoGastos - totalGasto);
      }
    }
    return total;
  }, 0);

  // Total de itens comprados
  const totalItensComprados = todasListas.reduce((total, lista) => {
    return total + lista.itens.filter(item => item.comprado).length;
  }, 0);

  // Média por lista (gasto total / número de listas)
  const mediaPorLista = listasFinalizadas.length > 0 
    ? gastoTotal / listasFinalizadas.length 
    : 0;

  return {
    gastoTotal,
    economia,
    totalItensComprados,
    mediaPorLista,
    totalListas: todasListas.length,
    listasFinalizadas: listasFinalizadas.length
  };
}

// Calcular dados para o gráfico mensal
export function calcularDadosMensais() {
  const todasListas = mockListas as Lista[];
  const meses = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'];
  
  // Simulação baseada nos dados reais (você pode ajustar conforme sua necessidade)
  const dadosMensais = meses.map((mes, index) => {
    // Distribuir os gastos pelos meses baseado nos IDs das listas
    const gastoMes = todasListas.reduce((total, lista) => {
      // Usar o ID da lista para distribuir pelos meses (apenas para exemplo)
      const mesId = parseInt(lista.id) % 6;
      if (mesId === index) {
        const totalLista = lista.itens
          .reduce((soma, item) => soma + (item.precoUnitario || 0) * item.quantidade, 0);
        return total + totalLista;
      }
      return total;
    }, 0);

    return {
      name: mes,
      total: gastoMes || Math.random() * 2000 + 1000 // Fallback para dados de exemplo
    };
  });

  return dadosMensais;
}

// Calcular distribuição por categoria
export function calcularCategorias() {
  const todasListas = mockListas as Lista[];
  const categoriasMap = new Map<string, number>();

  todasListas.forEach(lista => {
    lista.itens.forEach(item => {
      const categoria = item.categoria;
      const valor = (item.precoUnitario || 0) * item.quantidade;
      categoriasMap.set(categoria, (categoriasMap.get(categoria) || 0) + valor);
    });
  });

  // Calcular total para percentuais
  const total = Array.from(categoriasMap.values()).reduce((acc, val) => acc + val, 0);

  // Converter para array e calcular percentuais
  const categoriasArray = Array.from(categoriasMap.entries()).map(([name, value]) => ({
    name,
    value: Math.round((value / total) * 100) // Percentual
  }));

  // Ordenar por valor e pegar as 5 principais
  return categoriasArray
    .sort((a, b) => b.value - a.value)
    .slice(0, 5);
}

// Calcular top itens por gasto
export function calcularTopItens(limite: number = 5) {
  const todasListas = mockListas as Lista[];
  const itensGasto: Array<{
    id: string;
    produto: string;
    categoria: string;
    totalGasto: number;
    quantidade: number;
  }> = [];

  todasListas.forEach(lista => {
    lista.itens.forEach(item => {
      const totalGasto = (item.precoUnitario || 0) * item.quantidade;
      itensGasto.push({
        id: item.id,
        produto: item.produto,
        categoria: item.categoria,
        totalGasto,
        quantidade: item.quantidade
      });
    });
  });

  return itensGasto
    .sort((a, b) => b.totalGasto - a.totalGasto)
    .slice(0, limite);
}

// Calcular tendência (comparação com mês anterior)
export function calcularTendencia() {
  const stats = calcularEstatisticas();
  // Simulação - você pode implementar uma lógica mais complexa depois
  return {
    gastoTotal: {
      value: "+12%",
      isPositive: false // Aumento no gasto é negativo
    },
    economia: {
      value: "+5%",
      isPositive: true
    }
  };
}