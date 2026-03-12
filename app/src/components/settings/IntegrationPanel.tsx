'use client';

import React from "react";
import { Cloud, CloudSync, Database, Download, Upload, Share2, Link as LinkIcon } from "lucide-react";

export default function IntegrationPanel() {
  return (
    <div className="space-y-8 animate-in slide-in-from-right duration-500">
      {/* Card Principal: Status da Nuvem */}
      <section className="bg-secondary rounded-[2.5rem] border border-border overflow-hidden">
        <div className="p-10 text-center bg-primary/20 border-b border-border/50">
          <div className="w-20 h-20 bg-accent/10 text-accent rounded-[2rem] flex items-center justify-center mx-auto mb-6 shadow-lg shadow-accent/5">
            <CloudSync size={40} />
          </div>
          <h2 className="text-2xl font-black text-text-main mb-2">Sincronização em Nuvem</h2>
          <p className="text-sm text-text-muted font-medium max-w-md mx-auto">
            Mantenha suas listas seguras e acessíveis em qualquer dispositivo conectando sua conta ao Firebase.
          </p>
          <button className="mt-8 px-8 py-4 bg-accent hover:bg-accent-hover text-white rounded-2xl font-black flex items-center gap-3 mx-auto transition-all active:scale-95 shadow-xl shadow-accent/20">
            <LinkIcon size={20} />
            CONECTAR AGORA
          </button>
        </div>

        {/* Status das Integrações */}
        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          <IntegrationStatusCard 
            name="Google Firebase" 
            status="Desconectado" 
            icon={<Database size={20} />} 
          />
          <IntegrationStatusCard 
            name="Backup Automático" 
            status="Inativo" 
            icon={<Cloud size={20} />} 
          />
        </div>
      </section>

      {/* Seção: Exportação de Dados */}
      <section className="bg-secondary rounded-[2.5rem] border border-border overflow-hidden">
        <div className="p-8 border-b border-border/50 bg-primary/20">
          <h2 className="text-xl font-black text-text-main flex items-center gap-3">
            <Share2 className="text-accent" size={24} />
            Portabilidade e Backup
          </h2>
        </div>

        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 bg-primary/40 rounded-3xl border border-border group hover:border-accent/50 transition-all cursor-pointer">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-secondary rounded-2xl text-accent group-hover:scale-110 transition-transform">
                <Download size={24} />
              </div>
              <div>
                <h4 className="font-bold text-text-main">Exportar JSON</h4>
                <p className="text-[10px] font-black text-text-muted uppercase">Backup completo</p>
              </div>
            </div>
            <p className="text-xs text-text-muted font-medium leading-relaxed">
              Baixe todas as suas listas e configurações em um arquivo compatível para restauração futura.
            </p>
          </div>

          <div className="p-6 bg-primary/40 rounded-3xl border border-border group hover:border-accent/50 transition-all cursor-pointer">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-secondary rounded-2xl text-accent group-hover:scale-110 transition-transform">
                <Upload size={24} />
              </div>
              <div>
                <h4 className="font-bold text-text-main">Importar Dados</h4>
                <p className="text-[10px] font-black text-text-muted uppercase">Restaurar listas</p>
              </div>
            </div>
            <p className="text-xs text-text-muted font-medium leading-relaxed">
              Carregue um arquivo .json para mesclar ou substituir suas listas atuais no dispositivo.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

function IntegrationStatusCard({ name, status, icon }: { name: string, status: string, icon: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between p-5 bg-primary/30 rounded-2xl border border-border">
      <div className="flex items-center gap-3">
        <div className="text-text-muted opacity-50">{icon}</div>
        <span className="font-bold text-text-main text-sm">{name}</span>
      </div>
      <span className="text-[9px] font-black text-text-muted/40 uppercase bg-secondary px-3 py-1 rounded-full border border-border">
        {status}
      </span>
    </div>
  );
}