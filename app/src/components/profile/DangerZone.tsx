'use client';

import React from "react";
import { AlertOctagon, Trash2, RefreshCcw, AlertTriangle } from "lucide-react";

export default function DangerZone() {
  return (
    <section className="bg-secondary/50 rounded-[2.5rem] border border-danger/20 shadow-sm overflow-hidden">
      {/* Cabeçalho de Alerta */}
      <div className="p-8 border-b border-danger/10 bg-danger/5">
        <h2 className="text-xl font-black text-danger flex items-center gap-3">
          <AlertOctagon size={24} />
          Zona Crítica
        </h2>
        <p className="text-sm text-danger/60 font-medium mt-1">
          Ações irreversíveis que afetam seus dados e conta. Prossiga com cuidado.
        </p>
      </div>

      <div className="p-8 space-y-6">
        {/* Card: Resetar Dados */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 bg-primary/40 rounded-3xl border border-border">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-primary rounded-2xl text-text-muted">
              <RefreshCcw size={24} />
            </div>
            <div>
              <h4 className="font-bold text-text-main">Resetar Dados Locais</h4>
              <p className="text-xs text-text-muted font-medium italic">Limpa todas as listas do LocalStorage sem excluir a conta.</p>
            </div>
          </div>
          <button className="px-5 py-2.5 bg-secondary border border-border text-text-main font-black text-[10px] uppercase tracking-widest rounded-xl hover:bg-primary hover:text-danger hover:border-danger/30 transition-all">
            Resetar Agora
          </button>
        </div>

        {/* Card: Excluir Conta */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 bg-danger/5 rounded-3xl border border-danger/10">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-danger/10 text-danger rounded-2xl">
              <Trash2 size={24} />
            </div>
            <div>
              <h4 className="font-bold text-danger">Excluir Minha Conta</h4>
              <p className="text-xs text-danger/60 font-medium">Remove permanentemente todos os seus dados e acessos.</p>
            </div>
          </div>
          <button className="px-5 py-2.5 bg-danger text-white font-black text-[10px] uppercase tracking-widest rounded-xl hover:bg-danger-hover shadow-lg shadow-danger/20 transition-all active:scale-95">
            Excluir Permanentemente
          </button>
        </div>

        {/* Aviso de Segurança */}
        <div className="flex items-center gap-3 px-4 py-3 bg-primary/20 rounded-2xl">
          <AlertTriangle size={16} className="text-text-muted opacity-40" />
          <p className="text-[10px] font-bold text-text-muted/50 uppercase tracking-tighter">
            Para sua segurança, algumas ações podem solicitar sua senha novamente.
          </p>
        </div>
      </div>
    </section>
  );
}