'use client';

import React, { useState } from "react";
import { BellRing, Target, Calendar, MessageSquare, Smartphone } from "lucide-react";

export default function NotificationRules() {
  const [rules, setRules] = useState({
    budgetAlert: true,
    weeklySummary: false,
    itemReminders: true,
    priceChange: true
  });

  return (
    <div className="space-y-8 animate-in slide-in-from-right duration-500">
      {/* Alertas de Orçamento */}
      <section className="bg-secondary rounded-[2.5rem] border border-border overflow-hidden">
        <div className="p-8 border-b border-border/50 bg-primary/20">
          <h2 className="text-xl font-black text-text-main flex items-center gap-3">
            <Target className="text-accent" size={24} />
            Alertas de Orçamento
          </h2>
        </div>
        
        <div className="p-8 space-y-6">
          <div className="flex items-center justify-between p-6 bg-primary/30 rounded-3xl border border-border/50">
            <div className="flex gap-4">
              <div className="p-3 bg-secondary rounded-2xl text-accent">
                <Smartphone size={24} />
              </div>
              <div>
                <h4 className="font-bold text-text-main">Aviso de Teto de Gastos</h4>
                <p className="text-xs text-text-muted font-medium">Notificar quando a lista atingir 80% do teto definido.</p>
              </div>
            </div>
            <button 
              onClick={() => setRules({...rules, budgetAlert: !rules.budgetAlert})}
              className={`w-12 h-6 rounded-full transition-all relative ${rules.budgetAlert ? 'bg-accent' : 'bg-border'}`}
            >
              <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${rules.budgetAlert ? 'left-7' : 'left-1'}`} />
            </button>
          </div>
        </div>
      </section>

      {/* Preferências de Entrega */}
      <section className="bg-secondary rounded-[2.5rem] border border-border overflow-hidden">
        <div className="p-8 border-b border-border/50 bg-primary/20">
          <h2 className="text-xl font-black text-text-main flex items-center gap-3">
            <BellRing className="text-accent" size={24} />
            Canais de Notificação
          </h2>
        </div>

        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          <ChannelToggle 
            icon={<MessageSquare size={20} />} 
            label="E-mail" 
            description="Resumos mensais em PDF"
            active={false} 
          />
          <ChannelToggle 
            icon={<Smartphone size={20} />} 
            label="Push (Navegador)" 
            description="Alertas em tempo real"
            active={true} 
          />
        </div>
      </section>

      {/* Lembretes Programados */}
      <section className="bg-secondary rounded-[2.5rem] border border-border overflow-hidden">
        <div className="p-8 border-b border-border/50 bg-primary/20">
          <h2 className="text-xl font-black text-text-main flex items-center gap-3">
            <Calendar className="text-accent" size={24} />
            Frequência de Relatórios
          </h2>
        </div>

        <div className="p-8 space-y-4">
          <label className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] ml-1">
            Enviar resumo de economia
          </label>
          <div className="flex gap-3">
            {['Nunca', 'Semanal', 'Mensal'].map((freq) => (
              <button 
                key={freq}
                className={`flex-1 py-3 rounded-xl font-bold text-xs uppercase tracking-widest border transition-all ${
                  freq === 'Mensal' 
                  ? 'bg-accent border-accent text-white' 
                  : 'bg-primary border-border text-text-muted hover:border-text-muted/50'
                }`}
              >
                {freq}
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function ChannelToggle({ icon, label, description, active }: { icon: React.ReactNode, label: string, description: string, active: boolean }) {
  return (
    <div className={`p-5 rounded-2xl border-2 transition-all flex flex-col gap-4 ${active ? 'border-accent bg-accent/5' : 'border-border bg-primary/20 opacity-60'}`}>
      <div className="flex items-center justify-between">
        <div className={active ? 'text-accent' : 'text-text-muted'}>{icon}</div>
        <div className={`w-2 h-2 rounded-full ${active ? 'bg-accent animate-pulse' : 'bg-text-muted'}`} />
      </div>
      <div>
        <h4 className={`font-bold text-sm ${active ? 'text-text-main' : 'text-text-muted'}`}>{label}</h4>
        <p className="text-[10px] font-medium text-text-muted">{description}</p>
      </div>
    </div>
  );
}