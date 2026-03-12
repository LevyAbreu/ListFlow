'use client';

import React from "react";
import { 
  Settings2, 
  BellRing, 
  ShieldCheck, 
  Database, 
  Share2,
  ChevronRight
} from "lucide-react";

interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  id: string;
  active: boolean;
  onClick: (id: string) => void;
}

function SidebarItem({ icon, label, id, active, onClick }: SidebarItemProps) {
  return (
    <button
      onClick={() => onClick(id)}
      className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all group ${
        active 
        ? 'bg-accent text-white shadow-lg shadow-accent/20' 
        : 'hover:bg-secondary text-text-muted hover:text-text-main'
      }`}
    >
      <div className="flex items-center gap-3">
        <span className={`${active ? 'text-white' : 'text-accent group-hover:scale-110 transition-transform'}`}>
          {icon}
        </span>
        <span className="text-sm font-black uppercase tracking-widest">{label}</span>
      </div>
      <ChevronRight size={16} className={`${active ? 'opacity-100' : 'opacity-0 group-hover:opacity-40'} transition-all`} />
    </button>
  );
}

export default function SettingsSidebar({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (id: string) => void }) {
  const menuItems = [
    { id: 'geral', label: 'Geral', icon: <Settings2 size={20} /> },
    { id: 'notificacoes', label: 'Notificações', icon: <BellRing size={20} /> },
    { id: 'seguranca', label: 'Segurança', icon: <ShieldCheck size={20} /> },
    { id: 'dados', label: 'Dados & Nuvem', icon: <Database size={20} /> },
    { id: 'conectar', label: 'Integrações', icon: <Share2 size={20} /> },
  ];

  return (
    <aside className="space-y-2">
      <div className="px-4 mb-6">
        <h3 className="text-[10px] font-black text-text-muted/40 uppercase tracking-[0.3em]">Sistema</h3>
      </div>
      <nav className="flex flex-col gap-1">
        {menuItems.map((item) => (
          <SidebarItem
            key={item.id}
            id={item.id}
            label={item.label}
            icon={item.icon}
            active={activeTab === item.id}
            onClick={setActiveTab}
          />
        ))}
      </nav>

      {/* Card de Informação da Versão */}
      <div className="mt-10 p-6 bg-secondary/30 rounded-[2rem] border border-border/50">
        <p className="text-[10px] font-black text-text-muted uppercase mb-1">Versão do App</p>
        <p className="text-sm font-bold text-text-main">ListFlow v1.2.0-beta</p>
      </div>
    </aside>
  );
}