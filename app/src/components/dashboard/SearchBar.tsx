"use client";

import { Search } from "lucide-react";

interface SearchBarProps {
  onSearch: (term: string) => void;
}

export default function SearchBar({ onSearch }: SearchBarProps) {
  return (
    <div className="relative w-full md:w-auto">
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
      <input 
        type="text" 
        placeholder="Buscar lista..." 
        // Adicionei w-full para mobile e md:w-72 para manter o tamanho no desktop
        className="pl-12 pr-4 py-3 md:py-2.5 bg-secondary border border-border text-text-main rounded-xl outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent w-full md:w-72 transition-all shadow-sm font-medium"
        onChange={(e) => onSearch(e.target.value)}
      />
    </div>
  );
}