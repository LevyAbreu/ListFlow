"use client";

import { MoreVertical, LayoutGrid, AlertCircle } from "lucide-react";
import Link from "next/link";

interface ListaCardProps {
  lista: {
    id: string;
    nome: string;
    tipo: string;
    itens: any[];
    tetoGastos?: number;
  };  
}

export default function ListaCard({ lista }: ListaCardProps) {
  return (
    <Link href={`/src/screens/${lista.id}`} className="block">
      {/* Reduzi o padding de p-6 para p-4 no mobile */}
      <div className="group bg-secondary p-4 md:p-6 rounded-2xl border border-border hover:border-accent hover:shadow-xl hover:shadow-accent/5 transition-all cursor-pointer relative h-full flex flex-col justify-between">
        
        {/* Header do Card */}
        <div className="flex justify-between items-start mb-3">
          <div className="space-y-1 overflow-hidden">
            {/* Título menor no mobile (text-base) e truncate para não quebrar o layout */}
            <h3 className="font-bold text-base md:text-xl text-text-main group-hover:text-accent transition-colors truncate">
              {lista.nome}
            </h3>
            <span className="inline-block text-[8px] md:text-[10px] font-black px-1.5 py-0.5 bg-accent/10 text-accent rounded-md uppercase tracking-widest">
              {lista.tipo}
            </span>
          </div>
          
          <button 
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
            className="p-1 md:p-2 hover:bg-primary rounded-full transition-colors text-text-muted z-10"
          >
            <MoreVertical size={16} className="md:w-5 md:h-5" />
          </button>
        </div>
        
        {/* Informações da Lista - Reduzi o espaçamento vertical */}
        <div className="pt-3 border-t border-border/50 space-y-2">
          <div className="flex items-center gap-2 text-[11px] md:text-sm text-text-muted font-medium">
            <LayoutGrid size={14} className="text-accent md:w-4 md:h-4" />
            <span className="truncate">{lista.itens.length} itens</span>
          </div>
          
          {lista.tetoGastos ? (
            <div className="flex items-center gap-1.5 text-[11px] md:text-sm font-bold text-success">
              <AlertCircle size={14} className="md:w-4 md:h-4" />
              <span className="truncate">R$ {lista.tetoGastos.toFixed(0)}</span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 text-[11px] md:text-sm font-medium text-text-muted italic">
              <AlertCircle size={14} className="md:w-4 md:h-4" />
              <span className="truncate">Sem limite</span>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}