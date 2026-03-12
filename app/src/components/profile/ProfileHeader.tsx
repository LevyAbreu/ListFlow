'use client';

import React from "react";
import { Camera, ShieldCheck, MapPin, Calendar } from "lucide-react";

export default function ProfileHeader() {
  // Em uma aplicação real, esses dados viriam do seu contexto de usuário ou Firebase
  const user = {
    nome: "Levy Abreu",
    email: "levy.dev@exemplo.com",
    localizacao: "Manaus, AM",
    membroDesde: "Janeiro 2026",
    avatar: "" // URL da imagem se houver
  };

  return (
    <header className="relative mb-10">
      {/* Banner de Fundo Decorativo */}
      <div className="h-32 w-full bg-gradient-to-r from-accent/20 to-primary border border-border rounded-[2.5rem] mb-[-4rem]"></div>

      <div className="px-8 flex flex-col md:flex-row items-end gap-6">
        {/* Avatar com Botão de Edição */}
        <div className="relative group">
          <div className="w-32 h-32 rounded-[2rem] bg-secondary border-4 border-primary flex items-center justify-center overflow-hidden shadow-xl">
            {user.avatar ? (
              <img src={user.avatar} alt={user.nome} className="w-full h-full object-cover" />
            ) : (
              <span className="text-4xl font-black text-accent">{user.nome.charAt(0)}</span>
            )}
          </div>
          <button className="absolute bottom-2 right-2 p-2 bg-accent text-white rounded-xl shadow-lg hover:scale-110 active:scale-95 transition-all">
            <Camera size={18} />
          </button>
        </div>

        {/* Informações Principais */}
        <div className="flex-1 pb-2">
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-3xl font-black text-text-main tracking-tight">
              {user.nome}
            </h1>
            <span className="flex items-center gap-1 bg-success/10 text-success text-[10px] font-black px-2 py-1 rounded-lg uppercase tracking-widest border border-success/20">
              <ShieldCheck size={12} />
              Verificado
            </span>
          </div>
          
          <div className="flex flex-wrap items-center gap-4 text-sm font-bold text-text-muted">
            <div className="flex items-center gap-1.5">
              <MapPin size={16} className="text-accent" />
              {user.localizacao}
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar size={16} className="text-accent" />
              Membro desde {user.membroDesde}
            </div>
          </div>
        </div>

        {/* Ações Rápidas (Desktop) */}
        <div className="hidden md:flex gap-3 pb-2">
          <button className="px-6 py-3 bg-secondary border border-border rounded-2xl text-text-main font-black text-xs uppercase tracking-widest hover:border-accent transition-all">
            Editar Perfil
          </button>
        </div>
      </div>
    </header>
  );
}