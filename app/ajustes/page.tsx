'use client';

import React, { useState } from "react";
import SettingsSidebar from "@/src/components/settings/SettingsSidebar";
import GeneralSettings from "@/src/components/settings/GeneralSettings";
import IntegrationPanel from "@/src/components/settings/IntegrationPanel";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('geral');

  return (
    <div className="p-8 max-w-7xl mx-auto bg-primary min-h-screen animate-in fade-in duration-500">
      <header className="mb-12">
        <h1 className="text-5xl font-black text-text-main tracking-tighter uppercase leading-none mb-2">Configurações</h1>
        <p className="text-text-muted font-medium">Controle total sobre seu ecossistema ListFlow.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-12 items-start">
        <SettingsSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        <main className="min-h-[600px]">
          {activeTab === 'geral' && <GeneralSettings />}
          {activeTab === 'dados' && <IntegrationPanel />}
          
          {/* Outros tabs (notificações, segurança) podem ser adicionados seguindo o mesmo padrão */}
          {['notificacoes', 'seguranca', 'conectar'].includes(activeTab) && (
             <div className="h-full flex flex-col items-center justify-center text-center p-20 bg-secondary/20 rounded-[3rem] border-2 border-dashed border-border/50">
               <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mb-4 text-text-muted/20">
                 <SettingsSidebar activeTab={activeTab} setActiveTab={() => {}} /> {/* Apenas para ícone */}
               </div>
               <h3 className="text-xl font-black text-text-main uppercase tracking-widest">Em Desenvolvimento</h3>
               <p className="text-text-muted font-medium mt-2">Esta funcionalidade chegará na v1.3</p>
             </div>
          )}
        </main>
      </div>
    </div>
  );
}