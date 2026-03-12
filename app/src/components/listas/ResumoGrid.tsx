"use client";

import { CheckCircle2, ShoppingCart, AlertTriangle, DollarSign } from "lucide-react";
import ResumoCard from "./ResumoCard";

interface ResumoGridProps {
  marcados: number;
  faltam: number;
  totalPrevisto: number;
  estouro: number;
  tetoGastos?: number; // Novo prop
}

export default function ResumoGrid({ 
  marcados, 
  faltam, 
  totalPrevisto, 
  estouro, 
  tetoGastos 
}: ResumoGridProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-6 mb-8 md:mb-10">
      <ResumoCard 
        label="Concluído" 
        valor={marcados} 
        icon={<CheckCircle2 className="text-success" />} 
      />
      <ResumoCard 
        label="Pendentes" 
        valor={faltam} 
        icon={<ShoppingCart className="text-accent" />} 
      />
      
      {/* Card de Total Orçado com lógica de erro/excedente para mobile */}
      <ResumoCard 
        label="Total Orçado" 
        valor={`R$ ${totalPrevisto.toFixed(2)}`} 
        excedente={estouro > 0 ? estouro : undefined}
        variant={estouro > 0 ? 'danger' : 'default'}
      />
      
      {tetoGastos ? (
        <ResumoCard 
          label="Teto" 
          valor={`R$ ${tetoGastos.toFixed(2)}`} 
          icon={<DollarSign className="text-accent" />} 
        />
      ) : (
        <ResumoCard 
          label="Teto" 
          valor="N/D" 
          icon={<DollarSign className="text-text-muted" />} 
        />
      )}
      
      {/* Card de Excedente: Visível apenas no Desktop */}
      <div className="hidden md:block">
        <ResumoCard 
          label="Excedente" 
          valor={`R$ ${estouro.toFixed(2)}`} 
          variant={estouro > 0 ? 'danger' : 'default'} 
          icon={estouro > 0 ? <AlertTriangle className="animate-pulse" /> : null}
        />
      </div>
    </div>
  );
}