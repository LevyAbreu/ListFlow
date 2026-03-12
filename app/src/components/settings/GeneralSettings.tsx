'use client';

import React from "react";
import { Globe, DollarSign, List, Save, ChevronDown } from "lucide-react";

export default function GeneralSettings() {
  return (
    <div className="space-y-8 animate-in slide-in-from-right duration-500">
      {/* Seção: Localização e Moeda */}
      <section className="bg-secondary rounded-[2.5rem] border border-border overflow-hidden">
        <div className="p-8 border-b border-border/50 bg-primary/20">
          <h2 className="text-xl font-black text-text-main flex items-center gap-3">
            <Globe className="text-accent" size={24} />
            Regional e Moeda
          </h2>
        </div>
        
        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-3">
            <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">
              Moeda Padrão
            </label>
            <div className="relative">
              <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-accent" size={18} />
              <select className="w-full pl-12 pr-10 py-4 bg-primary border border-border text-text-main rounded-2xl outline-none appearance-none focus:border-accent font-bold cursor-pointer">
                <option value="BRL">Real Brasileiro (R$)</option>
                <option value="USD">Dólar Americano ($)</option>
                <option value="EUR">Euro (€)</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none" size={18} />
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">
              Idioma da Interface
            </label>
            <div className="relative">
              <Globe className="absolute left-4 top-1/2 -translate-y-1/2 text-accent" size={18} />
              <select className="w-full pl-12 pr-10 py-4 bg-primary border border-border text-text-main rounded-2xl outline-none appearance-none focus:border-accent font-bold cursor-pointer">
                <option value="pt-BR">Português (Brasil)</option>
                <option value="en-US">English (US)</option>
                <option value="es-ES">Español</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none" size={18} />
            </div>
          </div>
        </div>
      </section>

      {/* Seção: Gerenciar Categorias */}
      <section className="bg-secondary rounded-[2.5rem] border border-border overflow-hidden">
        <div className="p-8 border-b border-border/50 bg-primary/20 flex justify-between items-center">
          <h2 className="text-xl font-black text-text-main flex items-center gap-3">
            <List className="text-accent" size={24} />
            Categorias de Listas
          </h2>
          <button className="text-[10px] font-black text-accent uppercase tracking-widest hover:underline">
            + Adicionar Nova
          </button>
        </div>

        <div className="p-8">
          <div className="flex flex-wrap gap-3">
            {['Supermercado', 'Obra', 'Farmácia', 'Lazer', 'Eletrônicos', 'Pet Shop'].map((cat) => (
              <div key={cat} className="flex items-center gap-2 px-4 py-2 bg-primary border border-border rounded-xl group hover:border-accent transition-all">
                <span className="text-sm font-bold text-text-main">{cat}</span>
                <button className="text-text-muted hover:text-danger opacity-0 group-hover:opacity-100 transition-all text-xs">✕</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Seção: Comportamento do App */}
      <section className="bg-secondary rounded-[2.5rem] border border-border overflow-hidden">
        <div className="p-8 border-b border-border/50 bg-primary/20">
          <h2 className="text-xl font-black text-text-main flex items-center gap-3">
            <Save className="text-accent" size={24} />
            Comportamento
          </h2>
        </div>

        <div className="p-8 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-bold text-text-main">Salvamento Automático</h4>
              <p className="text-xs text-text-muted font-medium">Sincroniza alterações a cada item editado.</p>
            </div>
            <div className="w-12 h-6 bg-accent rounded-full relative">
              <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
            </div>
          </div>

          <div className="flex items-center justify-between pt-6 border-t border-border/40">
            <div>
              <h4 className="font-bold text-text-main">Confirmação de Exclusão</h4>
              <p className="text-xs text-text-muted font-medium">Sempre perguntar antes de apagar um item ou lista.</p>
            </div>
            <div className="w-12 h-6 bg-accent rounded-full relative">
              <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}