'use client';

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

interface FaqItem {
  pergunta: string;
  resposta: string;
}

const faqs: FaqItem[] = [
  {
    pergunta: "Como criar uma nova lista de compras?",
    resposta: "Na tela inicial, clique no botão 'Nova Lista' no canto superior direito. Escolha um nome e a categoria (ex: Supermercado, Obra) para começar a adicionar itens."
  },
  {
    pergunta: "O que acontece se eu ultrapassar o teto de gastos?",
    resposta: "O ListFlow emitirá um alerta visual no card de resumo da lista e nos relatórios, indicando o valor exato do 'Estouro' para que possas ajustar as prioridades."
  },
  {
    pergunta: "Os meus dados ficam salvos onde?",
    resposta: "Atualmente, os seus dados são guardados localmente no seu navegador para garantir rapidez e privacidade. Em breve, teremos sincronização em nuvem."
  },
  {
    pergunta: "Como exportar os relatórios mensais?",
    resposta: "Vá até a aba de 'Relatórios', selecione o período desejado e clique no botão 'Exportar PDF' no topo da página."
  }
];

export default function FaqAccordion() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="bg-secondary rounded-[2.5rem] border border-border shadow-sm overflow-hidden">
      <div className="p-8 border-b border-border/50 bg-primary/20">
        <h2 className="text-xl font-black text-text-main flex items-center gap-3">
          <HelpCircle className="text-accent" size={24} />
          Dúvidas Frequentes
        </h2>
      </div>

      <div className="divide-y divide-border/40">
        {faqs.map((faq, index) => (
          <div key={index} className="group">
            <button 
              onClick={() => toggleFaq(index)}
              className="w-full flex items-center justify-between px-8 py-6 text-left hover:bg-primary/30 transition-all"
            >
              <span className={`font-bold text-lg transition-colors ${activeIndex === index ? 'text-accent' : 'text-text-main'}`}>
                {faq.pergunta}
              </span>
              <ChevronDown 
                size={20} 
                className={`text-text-muted transition-transform duration-300 ${activeIndex === index ? 'rotate-180 text-accent' : ''}`} 
              />
            </button>
            
            <div className={`overflow-hidden transition-all duration-300 ease-in-out ${activeIndex === index ? 'max-h-48' : 'max-h-0'}`}>
              <div className="px-8 pb-6 text-text-muted font-medium leading-relaxed">
                {faq.resposta}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}