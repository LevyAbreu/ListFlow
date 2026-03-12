"use client";

import { Plus } from "lucide-react";
import SearchBar from "./SearchBar";

interface HeaderDashboardProps {
  onSearch: (term: string) => void;
  onNewList: () => void;
}

export default function HeaderDashboard({ onSearch, onNewList }: HeaderDashboardProps) {
  return (
    // No mobile: flex-col. No desktop: flex-row e justify-between.
    <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
      <div>
        <h1 className="text-3xl font-extrabold text-text-main tracking-tight">Minhas Listas</h1>
        <p className="text-text-muted font-medium">Gerencie seus inventários e orçamentos com clareza.</p>
      </div>

      {/* Container de ações: No mobile empilha (flex-col), no desktop alinha (flex-row) */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center gap-4">
        <SearchBar onSearch={onSearch} />
        
        <button 
          onClick={onNewList}
          className="flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white px-5 py-3 md:py-2.5 rounded-xl font-bold shadow-md shadow-accent/20 transition-all active:scale-95 w-full md:w-auto"
        >
          <Plus size={20} /> Nova lista
        </button>
      </div>
    </header>
  );
}