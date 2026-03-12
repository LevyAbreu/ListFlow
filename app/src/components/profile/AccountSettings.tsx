'use client';

import React from "react";
import { User, Mail, Phone, Lock, Save } from "lucide-react";

export default function AccountSettings() {
  return (
    <section className="bg-secondary rounded-[2.5rem] border border-border shadow-sm overflow-hidden">
      {/* Cabeçalho da Seção */}
      <div className="p-8 border-b border-border/50 bg-primary/20">
        <h2 className="text-xl font-black text-text-main flex items-center gap-3">
          <User className="text-accent" size={24} />
          Configurações de Conta
        </h2>
        <p className="text-sm text-text-muted font-medium mt-1">
          Gerencie suas informações básicas e credenciais de acesso.
        </p>
      </div>

      {/* Formulário */}
      <div className="p-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Campo: Nome */}
          <div className="space-y-2">
            <label className="text-xs font-black text-text-muted uppercase tracking-widest ml-1">
              Nome Completo
            </label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
              <input 
                type="text" 
                defaultValue="Levy Abreu"
                className="w-full pl-12 pr-4 py-3.5 bg-primary border border-border text-text-main rounded-2xl outline-none focus:border-accent focus:ring-4 focus:ring-accent/5 transition-all font-bold"
              />
            </div>
          </div>

          {/* Campo: E-mail */}
          <div className="space-y-2">
            <label className="text-xs font-black text-text-muted uppercase tracking-widest ml-1">
              E-mail Principal
            </label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
              <input 
                type="email" 
                defaultValue="levy.dev@exemplo.com"
                className="w-full pl-12 pr-4 py-3.5 bg-primary border border-border text-text-main rounded-2xl outline-none focus:border-accent focus:ring-4 focus:ring-accent/5 transition-all font-bold"
              />
            </div>
          </div>

          {/* Campo: Telefone */}
          <div className="space-y-2">
            <label className="text-xs font-black text-text-muted uppercase tracking-widest ml-1">
              Telefone / WhatsApp
            </label>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
              <input 
                type="text" 
                defaultValue="+55 (92) 99XXX-XXXX"
                className="w-full pl-12 pr-4 py-3.5 bg-primary border border-border text-text-main rounded-2xl outline-none focus:border-accent focus:ring-4 focus:ring-accent/5 transition-all font-bold"
              />
            </div>
          </div>

          {/* Campo: Senha (Visual apenas) */}
          <div className="space-y-2">
            <label className="text-xs font-black text-text-muted uppercase tracking-widest ml-1">
              Senha
            </label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
              <input 
                type="password" 
                value="********"
                readOnly
                className="w-full pl-12 pr-4 py-3.5 bg-primary/50 border border-border text-text-muted rounded-2xl outline-none cursor-not-allowed font-bold"
              />
              <button className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-black text-accent uppercase hover:underline">
                Alterar
              </button>
            </div>
          </div>
        </div>

        {/* Botão Salvar */}
        <div className="flex justify-end pt-4 border-t border-border/40">
          <button className="flex items-center gap-2 bg-accent hover:bg-accent-hover text-white px-8 py-3.5 rounded-2xl font-black shadow-lg shadow-accent/20 transition-all active:scale-95 uppercase text-xs tracking-widest">
            <Save size={18} />
            Salvar Alterações
          </button>
        </div>
      </div>
    </section>
  );
}