"use client";

import { Edit3, Trash2, CheckCircle2, Circle, Package } from "lucide-react";
import { ItemLista } from "@/src/types";

interface TabelaItensProps {
  itens: ItemLista[];
  onToggleItem: (itemId: string) => void;
  onPrecoChange: (itemId: string, valor: string) => void;
  onQuantidadeChange: (itemId: string, valor: string) => void;
  onEditItem: (itemId: string) => void;
  onDeleteItem: (itemId: string) => void;
}

export default function TabelaItens({ 
  itens, 
  onToggleItem, 
  onPrecoChange,
  onQuantidadeChange,
  onEditItem,
  onDeleteItem 
}: TabelaItensProps) {
  
  if (itens.length === 0) {
    return (
      <div className="bg-secondary rounded-[2rem] border border-border py-20 text-center">
        <Package size={48} className="mx-auto mb-4 opacity-20 text-text-muted" />
        <p className="font-bold text-lg text-text-muted">Nenhum item encontrado</p>
      </div>
    );
  }

  return (
    <div className="space-y-3 md:space-y-0 md:bg-secondary md:rounded-[2rem] md:border md:border-border md:overflow-hidden">
      
      {/* HEADER DESKTOP */}
      <div className="hidden md:grid grid-cols-[auto_1fr_120px_150px_120px_100px] gap-4 px-8 py-5 border-b border-border bg-primary/50 text-[10px] font-black text-text-muted uppercase tracking-[0.2em]">
        <div>Status</div>
        <div>Produto</div>
        <div className="text-center">Qtd</div>
        <div className="text-center">Preço (R$)</div>
        <div className="text-right">Subtotal</div>
        <div className="text-right">Ações</div>
      </div>

      {/* LISTA DE ITENS */}
      <div className="space-y-3 md:space-y-0">
        {itens.map((item) => (
          <div 
            key={item.id} 
            className={`
              flex flex-col md:grid md:grid-cols-[auto_1fr_120px_150px_120px_100px] md:items-center gap-4 
              p-4 md:px-8 md:py-4 border md:border-none rounded-2xl md:rounded-none transition-all
              bg-secondary border-border md:hover:bg-primary/50
              ${item.comprado ? 'opacity-40' : 'opacity-100'} 
            `}
          >
            {/* CABEÇALHO DO CARD (Status + Nome + Ações) */}
            <div className="flex items-center gap-3">
              <button 
                onClick={() => onToggleItem(item.id)}
                className={`transition-all shrink-0 ${item.comprado ? 'text-accent' : 'text-text-muted/30 hover:text-accent'}`}
              >
                {item.comprado ? <CheckCircle2 size={28} /> : <Circle size={28} />}
              </button>

              <div className="flex-1 overflow-hidden">
                <h4 className={`font-bold text-base md:text-lg truncate text-text-main ${item.comprado ? 'line-through decoration-text-muted/50' : ''}`}>
                  {item.produto}
                </h4>
                <span className="text-[10px] font-black uppercase text-accent/60 tracking-wider">
                  {item.categoria}
                </span>
              </div>

              {/* Ações Mobile - Mantidas opacas */}
              <div className="flex md:hidden gap-1">
                <button 
                  onClick={() => onEditItem(item.id)} 
                  disabled={item.comprado}
                  className="p-2 text-text-muted"
                >
                  <Edit3 size={18} />
                </button>
                <button 
                  onClick={() => onDeleteItem(item.id)} 
                  className="p-2 text-text-muted/50"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>

            {/* CONTROLOS E VALORES */}
            <div className="grid grid-cols-2 md:contents gap-4 pt-3 md:pt-0 border-t border-border/50 md:border-none">
              
              {/* Quantidade */}
              <div className="flex items-center justify-center bg-primary/30 md:bg-transparent rounded-xl px-2 py-1">
                <input 
                  type="number"
                  value={item.quantidade}
                  disabled={item.comprado}
                  className="w-full bg-transparent text-center font-bold text-text-main outline-none disabled:cursor-not-allowed"
                  onChange={(e) => onQuantidadeChange(item.id, e.target.value)}
                />
              </div>

              {/* Preço Unitário */}
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-text-muted md:hidden">R$</span>
                <input 
                  type="text"
                  value={item.preco.toFixed(2)}
                  disabled={item.comprado}
                  className="w-full pl-8 md:pl-4 pr-4 py-2 bg-primary/30 md:bg-transparent border border-transparent focus:border-accent rounded-xl text-sm font-mono font-bold text-text-main text-right md:text-center outline-none disabled:cursor-not-allowed"
                  onChange={(e) => onPrecoChange(item.id, e.target.value)}
                />
              </div>

              {/* Subtotal */}
              <div className="col-span-2 md:col-span-1 flex justify-between items-center md:justify-end px-2">
                <span className="text-[10px] font-black text-text-muted uppercase md:hidden">Subtotal</span>
                <span className="font-mono font-black text-lg text-text-main">
                  R$ {item.subtotal.toFixed(2)}
                </span>
              </div>

              {/* Ações Desktop */}
              <div className="hidden md:flex items-center justify-end gap-1">
                <button 
                  onClick={() => onEditItem(item.id)} 
                  disabled={item.comprado}
                  className="p-2.5 text-text-muted hover:text-accent hover:bg-accent/10 rounded-xl transition-all disabled:opacity-50 disabled:hover:bg-transparent"
                >
                  <Edit3 size={18} />
                </button>
                <button 
                  onClick={() => onDeleteItem(item.id)} 
                  className="p-2.5 text-text-muted hover:text-danger hover:bg-danger/10 rounded-xl transition-all"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}