'use client';

import React, { useMemo, useState } from "react";
import { TrendingDown, Award, Package, ArrowRight, ChevronDown, ChevronUp } from "lucide-react";
import { calcularTopItens } from "@/src/utils/relatoriosUtils";

interface RankItem {
  id: string;
  produto: string;
  categoria: string;
  totalGasto: number;
  quantidade: number;
}

export default function RankingsTable() {
  const [mostrarTodos, setMostrarTodos] = useState(false);
  
  const topProdutos = useMemo(() => {
    return calcularTopItens(mostrarTodos ? 10 : 5) as RankItem[];
  }, [mostrarTodos]);

  const primeiroItem = topProdutos[0];

  return (
    <div className="bg-secondary rounded-2xl md:rounded-[2.5rem] border border-border shadow-sm overflow-hidden">
      {/* Header da Tabela */}
      <div className="p-5 md:p-8 border-b border-border/50 flex flex-col sm:flex-row sm:justify-between sm:items-center bg-primary/20 gap-4">
        <div>
          <h3 className="text-lg md:text-xl font-black text-text-main tracking-tight flex items-center gap-2">
            <Award className="text-accent shrink-0" size={20} />
            Top Itens (Maior Gasto)
          </h3>
          <p className="text-xs md:text-sm text-text-muted font-medium mt-1">
            Os produtos que mais impactaram o seu bolso.
          </p>
        </div>
        
        <button 
          onClick={() => setMostrarTodos(!mostrarTodos)}
          className="flex items-center justify-center gap-2 text-[10px] md:text-xs font-black text-accent uppercase tracking-widest hover:opacity-70 transition-opacity bg-accent/5 py-2 px-4 rounded-xl sm:bg-transparent sm:p-0"
        >
          {mostrarTodos ? "Ver Menos" : "Ver Todos"}
          {mostrarTodos ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>
      </div>

      {/* Lista de Itens */}
      <div className="divide-y divide-border/50">
        {topProdutos.map((item, index) => (
          <div 
            key={item.id} 
            className="p-4 md:px-8 md:py-5 flex items-center justify-between hover:bg-primary/30 transition-colors gap-3"
          >
            <div className="flex items-center gap-3 md:gap-5 flex-1 min-w-0">
              {/* Ranking Badge */}
              <div className={`
                w-7 h-7 md:w-10 md:h-10 rounded-lg md:rounded-xl flex items-center justify-center font-black text-xs md:text-base shrink-0
                ${index === 0 ? 'bg-accent text-white shadow-lg shadow-accent/20' : 'bg-primary text-text-muted/50'}
              `}>
                {index + 1}
              </div>

              <div className="min-w-0 flex-1">
                <h4 className="font-bold text-sm md:text-lg text-text-main truncate uppercase tracking-tight">
                  {item.produto}
                </h4>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-[9px] md:text-[10px] font-black text-accent/60 uppercase tracking-tighter truncate">
                    {item.categoria}
                  </span>
                  <span className="text-text-muted/30">•</span>
                  <span className="text-[9px] md:text-[10px] font-bold text-text-muted whitespace-nowrap">
                    {item.quantidade} {item.quantidade === 1 ? 'un' : 'unids'}
                  </span>
                </div>
              </div>
            </div>

            <div className="text-right shrink-0">
              <p className="text-base md:text-lg font-black text-text-main tracking-tight">
                R$ {item.totalGasto.toFixed(2)}
              </p>
              <div className="flex items-center justify-end gap-1 text-[8px] md:text-[10px] font-bold text-danger/70">
                <TrendingDown size={10} className="md:w-3 md:h-3" />
                <span className="hidden xs:inline">Peso no orçamento</span>
                <span className="xs:hidden">Peso</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer / Dica de Insight - Ajustada para mobile */}
      {primeiroItem && (
        <div className="p-4 md:p-6 bg-primary/10 border-t border-border/50">
          <div className="flex items-start md:items-center gap-3 text-text-muted">
            <Package size={18} className="opacity-50 mt-1 md:mt-0 shrink-0" />
            <p className="text-[10px] md:text-xs font-medium leading-relaxed">
              <strong className="text-text-main">Dica:</strong> Considere alternativas para{' '}
              <span className="text-accent italic font-bold">"{primeiroItem.produto}"</span>{' '}
              para reduzir seus gastos.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}