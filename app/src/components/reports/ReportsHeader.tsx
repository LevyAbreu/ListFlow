'use client';

import React from "react";
import { Calendar, Download, ChevronDown } from "lucide-react";

export default function ReportsHeader() {
  return (
    <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 md:mb-10">
      {/* Título e Texto de Apoio */}
      <div className="space-y-1">
        <h1 className="text-3xl md:text-4xl font-black text-text-main tracking-tight leading-tight">
          Relatórios
        </h1>
        <p className="text-sm md:text-base text-text-muted font-medium max-w-sm md:max-w-none">
          Análise detalhada do seu fluxo financeiro e hábitos de consumo.
        </p>
      </div>

      {/* Controles: Filtro de Data e Exportação */}
      {/* No mobile, usamos grid-cols-2 ou flex para manter os botões na mesma linha */}
      <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
        
        {/* Seletor de Período */}
        <div className="relative group w-full sm:w-auto flex-1">
          <button className="flex items-center gap-2 bg-secondary border border-border px-4 py-3 rounded-xl md:rounded-2xl text-text-main font-bold hover:border-accent transition-all w-full sm:min-w-[200px] justify-between shadow-sm text-sm">
            <div className="flex items-center gap-2">
              <Calendar size={18} className="text-accent shrink-0" />
              <span className="truncate">Últimos 30 dias</span>
            </div>
            <ChevronDown size={16} className="text-text-muted group-hover:text-accent transition-colors shrink-0" />
          </button>
          
          {/* Menu Dropdown - Ajustado para mobile */}
          <div className="absolute top-full left-0 md:right-0 mt-2 w-full bg-secondary border border-border rounded-xl md:rounded-2xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 p-2 border-t-4 border-t-accent">
            {['Este mês', 'Últimos 3 meses', 'Todo o período'].map((periodo) => (
              <button key={periodo} className="w-full text-left px-4 py-2.5 text-xs md:text-sm font-bold text-text-muted hover:bg-primary hover:text-accent rounded-lg transition-all">
                {periodo}
              </button>
            ))}
          </div>
        </div>

        {/* Botão de Exportação */}
        <button className="flex items-center justify-center gap-2 bg-text-main text-secondary px-5 py-3 rounded-xl md:rounded-2xl font-black hover:bg-text-main/90 transition-all active:scale-95 shadow-lg shadow-text-main/10 w-full sm:w-auto text-sm">
          <Download size={18} className="md:w-5 md:h-5" />
          <span className="whitespace-nowrap">EXPORTAR PDF</span>
        </button>

      </div>
    </header>
  );
}