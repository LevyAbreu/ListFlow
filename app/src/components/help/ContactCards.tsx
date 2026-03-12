'use client';

import React from "react";
import { Mail, Github, MessageSquareText } from "lucide-react";

export default function ContactCards() {
  return (
    <section className="py-8 mb-12">
      <h2 className="text-2xl font-black text-text-main mb-8 tracking-tight uppercase tracking-[0.1em]">
        Ainda precisa de ajuda?
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card de E-mail */}
        <div className="bg-secondary p-6 rounded-3xl border border-border flex flex-col items-center text-center group">
          <div className="p-4 bg-primary rounded-2xl text-accent mb-4 group-hover:bg-accent group-hover:text-white transition-all">
            <Mail size={24} />
          </div>
          <h4 className="font-bold text-text-main mb-1">E-mail de Suporte</h4>
          <p className="text-xs text-text-muted font-medium mb-4">Respostas em até 24h</p>
          <a href="mailto:suporte@listflow.com" className="text-sm font-black text-accent hover:underline italic">
            suporte@listflow.com
          </a>
        </div>

        {/* Card de GitHub / Comunidade */}
        <div className="bg-secondary p-6 rounded-3xl border border-border flex flex-col items-center text-center group">
          <div className="p-4 bg-primary rounded-2xl text-text-main mb-4 group-hover:bg-text-main group-hover:text-secondary transition-all">
            <Github size={24} />
          </div>
          <h4 className="font-bold text-text-main mb-1">Código Aberto</h4>
          <p className="text-xs text-text-muted font-medium mb-4">Contribua no repositório</p>
          <a href="#" className="text-sm font-black text-text-main hover:underline uppercase tracking-tighter">
            Ver GitHub
          </a>
        </div>

        {/* Card de Feedback */}
        <div className="bg-secondary p-6 rounded-3xl border border-border flex flex-col items-center text-center group">
          <div className="p-4 bg-primary rounded-2xl text-success mb-4 group-hover:bg-success group-hover:text-white transition-all">
            <MessageSquareText size={24} />
          </div>
          <h4 className="font-bold text-text-main mb-1">Sugestões</h4>
          <p className="text-xs text-text-muted font-medium mb-4">Ajude a melhorar o app</p>
          <button className="text-sm font-black text-success hover:underline uppercase tracking-tighter">
            Enviar Feedback
          </button>
        </div>
      </div>
    </section>
  );
}