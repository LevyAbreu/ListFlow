"use client";

import React, { isValidElement, cloneElement } from "react";

interface ResumoCardProps {
  label: string;
  valor: string | number;
  icon?: React.ReactNode;
  variant?: 'default' | 'danger';
  excedente?: number; // Nova prop para o valor excedente
}

export default function ResumoCard({ label, valor, icon, variant = 'default', excedente }: ResumoCardProps) {
  const isDanger = variant === 'danger';
  
  return (
    <div className={`p-4 md:p-6 rounded-2xl md:rounded-[1.5rem] border transition-all duration-300 h-full flex flex-col justify-between ${
      isDanger 
        ? 'bg-danger/5 border-danger/20 shadow-lg shadow-danger/5' 
        : 'bg-secondary border-border hover:border-accent/30'
    }`}>
      <div className="flex justify-between items-start mb-2 md:mb-3">
        <p className="text-[9px] md:text-[10px] font-black text-text-muted uppercase tracking-wider">
          {label}
        </p>
        
        {icon && isValidElement(icon) && (
          <div className={`p-1.5 md:p-2 rounded-lg ${isDanger ? 'bg-danger/10' : 'bg-primary'} scale-90 md:scale-100`}>
            {cloneElement(icon as React.ReactElement<any>, { size: 16 })}
          </div>
        )}
      </div>
      
      <div className="flex flex-wrap items-baseline gap-1.5">
        <p className={`text-xl md:text-3xl font-black tracking-tight truncate ${isDanger ? 'text-danger' : 'text-text-main'}`}>
          {valor}
        </p>
        
        {/* Exibição sutil do excedente (apenas se houver valor) */}
        {excedente && (
          <span className="text-[10px] md:text-xs font-bold text-danger/60 italic">
            (+R$ {excedente.toFixed(2)})
          </span>
        )}
      </div>
    </div>
  );
}