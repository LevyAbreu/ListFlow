'use client';

import React, { useState } from "react";
import { Settings, Moon, Sun, Monitor, Bell, BellOff } from "lucide-react";

export default function AppPreferences() {
  const [theme, setTheme] = useState('dark');
  const [notifications, setNotifications] = useState(true);

  return (
    <section className="bg-secondary rounded-[2.5rem] border border-border shadow-sm overflow-hidden">
      <div className="p-8 border-b border-border/50 bg-primary/20">
        <h2 className="text-xl font-black text-text-main flex items-center gap-3">
          <Settings className="text-accent" size={24} />
          Preferências do App
        </h2>
        <p className="text-sm text-text-muted font-medium mt-1">
          Personalize sua interface e como o ListFlow se comunica com você.
        </p>
      </div>

      <div className="p-8 space-y-10">
        {/* Seletor de Tema */}
        <div className="space-y-4">
          <label className="text-xs font-black text-text-muted uppercase tracking-[0.2em] ml-1">
            Tema da Interface
          </label>
          <div className="grid grid-cols-3 gap-4">
            <ThemeOption 
              active={theme === 'light'} 
              onClick={() => setTheme('light')}
              icon={<Sun size={20} />} 
              label="Claro" 
            />
            <ThemeOption 
              active={theme === 'dark'} 
              onClick={() => setTheme('dark')}
              icon={<Moon size={20} />} 
              label="Escuro" 
            />
            <ThemeOption 
              active={theme === 'system'} 
              onClick={() => setTheme('system')}
              icon={<Monitor size={20} />} 
              label="Sistema" 
            />
          </div>
        </div>

        {/* Toggle de Notificações */}
        <div className="flex items-center justify-between p-6 bg-primary/30 rounded-3xl border border-border">
          <div className="flex items-center gap-4">
            <div className={`p-3 rounded-2xl ${notifications ? 'bg-accent/10 text-accent' : 'bg-text-muted/10 text-text-muted'}`}>
              {notifications ? <Bell size={24} /> : <BellOff size={24} />}
            </div>
            <div>
              <h4 className="font-bold text-text-main">Notificações Inteligentes</h4>
              <p className="text-xs text-text-muted font-medium">Alertas de teto de gastos e lembretes.</p>
            </div>
          </div>
          
          <button 
            onClick={() => setNotifications(!notifications)}
            className={`w-14 h-8 rounded-full transition-all relative ${notifications ? 'bg-accent' : 'bg-border'}`}
          >
            <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${notifications ? 'left-7' : 'left-1'}`} />
          </button>
        </div>
      </div>
    </section>
  );
}

function ThemeOption({ active, icon, label, onClick }: { active: boolean, icon: React.ReactNode, label: string, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center gap-3 p-4 rounded-2xl border-2 transition-all ${
        active 
        ? 'border-accent bg-accent/5 text-accent shadow-lg shadow-accent/5' 
        : 'border-border bg-primary text-text-muted hover:border-text-muted/50'
      }`}
    >
      {icon}
      <span className="text-[10px] font-black uppercase tracking-widest">{label}</span>
    </button>
  );
}