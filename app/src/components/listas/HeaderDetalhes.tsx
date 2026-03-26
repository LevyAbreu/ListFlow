"use client";

import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import ProgressBar from "./ProgressBar";

interface HeaderDetalhesProps {
  nome: string;
  tipo: string;
  totalItens: number;
  progresso: number;
}

export default function HeaderDetalhes({ nome, tipo, totalItens, progresso }: HeaderDetalhesProps) {
  return (
    <header className="mb-8 md:mb-10">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 md:gap-4 overflow-hidden">
          {/* Botão Voltar: Ajustado para ser mais compacto no mobile */}
          <Link 
            href="/screens/dashboard" 
            className="p-2 md:p-2.5 bg-secondary md:bg-transparent hover:bg-secondary rounded-xl text-text-muted transition-all border border-border md:border-transparent hover:border-border shrink-0"
          >
            <ChevronLeft size={20} className="md:w-[22px]" />
          </Link>
          
          <div className="overflow-hidden">
            {/* Título: text-2xl no mobile e text-4xl no desktop */}
            <h1 className="text-2xl md:text-4xl font-black text-text-main tracking-tight leading-tight truncate">
              {nome}
            </h1>
            
            <div className="flex items-center gap-2 md:gap-3 text-[10px] md:text-sm font-bold text-accent uppercase tracking-widest mt-1">
              <span className="bg-accent/10 px-2 py-0.5 rounded-md shrink-0">{tipo}</span>
              <span className="text-text-muted/40">•</span>
              <span className="text-text-muted truncate">{totalItens} Itens</span>
            </div>
          </div>
        </div>
        
        {/* ProgressBar: Oculta no mobile (hidden) e visível a partir de md (flex/block) */}
        <div className="hidden md:block">
          <ProgressBar progresso={progresso} totalItens={totalItens} />
        </div>
      </div>
    </header>
  );
}