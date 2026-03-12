'use client';

import React, { useMemo } from "react";
import { 
  TrendingUp, 
  Wallet, 
  ShoppingBag, 
  Target, 
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";
import { calcularEstatisticas, calcularTendencia } from "@/src/utils/relatoriosUtils";

interface SummaryCardProps {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  description: string;
  trend?: {
    value: string;
    isPositive: boolean;
  };
}

function SummaryCard({ label, value, icon, description, trend }: SummaryCardProps) {
  return (
    <div className="bg-secondary p-4 md:p-6 rounded-2xl md:rounded-[2rem] border border-border hover:border-accent/30 transition-all group shadow-sm flex flex-col justify-between h-full">
      <div className="flex justify-between items-start mb-3 md:mb-4">
        
        {/* Correção do erro de tipagem no ícone */}
        <div className="p-2 md:p-3 bg-primary rounded-xl md:rounded-2xl text-accent group-hover:scale-110 transition-transform shrink-0">
          {React.isValidElement(icon) 
            ? React.cloneElement(icon as React.ReactElement<any>, { 
                size: 18, 
                className: "md:w-6 md:h-6" 
              })
            : icon
          }
        </div>
        
        {trend && (
          <div className={`flex items-center gap-0.5 md:gap-1 text-[9px] md:text-[10px] font-black px-1.5 md:px-2 py-0.5 md:py-1 rounded-lg ${
            trend.isPositive ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'
          }`}>
            {trend.isPositive ? <ArrowUpRight size={10} className="md:w-3 md:h-3" /> : <ArrowDownRight size={10} className="md:w-3 md:h-3" />}
            {trend.value}
          </div>
        )}
      </div>

      <div>
        <p className="text-[10px] md:text-xs font-black text-text-muted uppercase tracking-wider mb-1">
          {label}
        </p>
        <h3 className="text-lg md:text-2xl font-black text-text-main tracking-tight truncate">
          {value}
        </h3>
        <p className="text-[9px] md:text-xs font-medium text-text-muted opacity-70 mt-1 line-clamp-1">
          {description}
        </p>
      </div>
    </div>
  );
}

export default function SummaryGrid() {
  const stats = useMemo(() => {
    const estatisticas = calcularEstatisticas();
    const tendencias = calcularTendencia();

    return [
      {
        label: "Gasto Total",
        value: `R$ ${estatisticas.gastoTotal.toFixed(2)}`,
        icon: <Wallet />,
        description: `${estatisticas.listasFinalizadas}/${estatisticas.totalListas} listas`,
        trend: tendencias.gastoTotal
      },
      {
        label: "Economia",
        value: `R$ ${estatisticas.economia.toFixed(2)}`,
        icon: <Target />,
        description: "Abaixo do teto",
        trend: tendencias.economia
      },
      {
        label: "Itens",
        value: estatisticas.totalItensComprados,
        icon: <ShoppingBag />,
        description: "Comprados no mês",
      },
      {
        label: "Média/Lista",
        value: `R$ ${estatisticas.mediaPorLista.toFixed(2)}`,
        icon: <TrendingUp />,
        description: "Valor médio",
      },
    ];
  }, []);

  return (
    // Grid de 2 colunas no mobile e 4 no desktop
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 mb-8 md:mb-10">
      {stats.map((stat, index) => (
        <SummaryCard key={index} {...stat} />
      ))}
    </div>
  );
}