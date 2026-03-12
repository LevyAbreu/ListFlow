"use client";

import { Search } from "lucide-react";

interface EmptyStateProps {
  searchTerm: string;
  onClearSearch: () => void;
}

export default function EmptyState({ searchTerm, onClearSearch }: EmptyStateProps) {
  return (
    <div className="col-span-full py-24 text-center border-2 border-dashed border-border rounded-3xl bg-secondary/50">
      <div className="max-w-xs mx-auto space-y-3">
        <Search size={40} className="mx-auto text-border" />
        <p className="text-text-muted font-semibold">
          Nenhuma lista encontrada para "{searchTerm}"
        </p>
        <button 
          onClick={onClearSearch} 
          className="text-accent text-sm font-bold hover:underline"
        >
          Limpar busca
        </button>
      </div>
    </div>
  );
}