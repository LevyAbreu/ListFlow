'use client';

import React from "react";
import { PlusCircle, ShoppingCart, PieChart } from "lucide-react";

export default function QuickStartGuide() {
  const steps = [
    {
      icon: <PlusCircle size={32} />,
      title: "Crie sua Lista",
      description: "Dê um nome, escolha uma categoria e defina seu teto de gastos para começar."
    },
    {
      icon: <ShoppingCart size={32} />,
      title: "Adicione Itens",
      description: "Insira os produtos, quantidades e atualize os preços em tempo real durante as compras."
    },
    {
      icon: <PieChart size={32} />,
      title: "Analise Gastos",
      description: "Confira seus relatórios e veja como está economizando mês a mês."
    }
  ];

  return (
    <section className="py-8">
      <h2 className="text-2xl font-black text-text-main mb-8 tracking-tight uppercase tracking-[0.1em]">
        Início Rápido
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {steps.map((step, index) => (
          <div key={index} className="relative group p-8 bg-secondary rounded-[2rem] border border-border hover:border-accent/30 transition-all">
            {/* Número do Passo */}
            <div className="absolute -top-4 -left-4 w-10 h-10 bg-accent text-white rounded-xl flex items-center justify-center font-black shadow-lg shadow-accent/20">
              {index + 1}
            </div>
            
            <div className="text-accent mb-4 group-hover:scale-110 transition-transform duration-300 origin-left">
              {step.icon}
            </div>
            
            <h3 className="text-xl font-black text-text-main mb-2">
              {step.title}
            </h3>
            <p className="text-sm text-text-muted font-medium leading-relaxed">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}