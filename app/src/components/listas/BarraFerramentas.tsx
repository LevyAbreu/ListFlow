"use client";

import { Search, Filter, Plus } from "lucide-react";

interface BarraFerramentasProps {
  onSearch: (term: string) => void;
  onAddItem: () => void;
}

export default function BarraFerramentas({ onSearch, onAddItem }: BarraFerramentasProps) {
  return (
    // Reduzi a margem inferior no mobile (mb-6) para aproximar da lista
    <div className="flex flex-col md:flex-row items-center justify-between gap-3 md:gap-4 mb-6 md:mb-8">
      
      {/* Container de Busca e Filtro: Agora usam a mesma linha no mobile */}
      <div className="flex items-center gap-2 w-full md:w-auto">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
          <input 
            type="text" 
            placeholder="Pesquisar..." 
            // Altura reduzida (py-2.5) no mobile para ser mais discreto
            className="pl-10 pr-4 py-2.5 md:py-3 bg-secondary border border-border text-text-main rounded-xl md:rounded-2xl w-full md:w-80 outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all shadow-sm text-sm"
            onChange={(e) => onSearch(e.target.value)}
          />
        </div>
        
        {/* Botão de Filtro: Mais compacto no mobile */}
        <button className="p-2.5 md:p-3 bg-secondary border border-border rounded-xl md:rounded-2xl text-text-muted hover:text-accent hover:bg-primary transition-colors shrink-0">
          <Filter size={18} className="md:w-5 md:h-5" />
        </button>
      </div>

      {/* Botão ADICIONAR ITEM: Adaptado para ocupar a largura total e ser mais "toque-amigável" */}
      <button 
        onClick={() => {
          console.log("🔵 Botão ADICIONAR ITEM clicado no BarraFerramentas");
          onAddItem();
        }}
        // Reduzi o padding vertical (py-3) e arredondamento (rounded-xl) no mobile
        className="w-full md:w-auto flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white px-6 py-3 md:py-3.5 rounded-xl md:rounded-2xl font-black text-xs md:text-sm shadow-lg shadow-accent/20 transition-all active:scale-95"
      >
        <Plus size={18} strokeWidth={3} className="md:w-[22px]" /> 
        <span>ADICIONAR ITEM</span>
      </button>
    </div>
  );
}