'use client';

import React from "react";
import { Search, LifeBuoy, BookOpen, MessageCircle } from "lucide-react";

export default function HelpHeader() {
  return (
    <header className="mb-12">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-black text-text-main tracking-tight leading-none mb-3">
          Como podemos ajudar?
        </h1>
        <p className="text-text-muted font-medium max-w-lg mx-auto">
          Encontre respostas rápidas sobre gestão de listas, relatórios e configurações do ListFlow.
        </p>
      </div>

      {/* Barra de Busca Centralizada */}
      <div className="relative max-w-2xl mx-auto mb-10">
        <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-accent" size={24} />
        <input 
          type="text" 
          placeholder="Procure por 'como criar lista', 'teto de gastos'..." 
          className="w-full pl-14 pr-6 py-5 bg-secondary border border-border text-text-main rounded-[2rem] outline-none focus:ring-4 focus:ring-accent/10 focus:border-accent transition-all shadow-lg shadow-text-main/5 font-medium"
        />
      </div>

      {/* Atalhos Rápidos */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
        <QuickAccessCard icon={<BookOpen size={20} />} label="Primeiros Passos" />
        <QuickAccessCard icon={<LifeBuoy size={20} />} label="Suporte Técnico" />
        <QuickAccessCard icon={<MessageCircle size={20} />} label="Feedback" />
      </div>
    </header>
  );
}

function QuickAccessCard({ icon, label }: { icon: React.ReactNode, label: string }) {
  return (
    <button className="flex items-center justify-center gap-3 bg-secondary/50 border border-border p-4 rounded-2xl hover:border-accent hover:text-accent transition-all group font-bold text-text-muted text-sm uppercase tracking-widest">
      <span className="group-hover:scale-110 transition-transform">{icon}</span>
      {label}
    </button>
  );
}