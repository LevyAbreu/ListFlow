"use client";

import { X } from "lucide-react";
import { categoriasPredefinidas } from "../../data/mockdata";

interface NovaListaModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function NovaListaModal({ isOpen, onClose }: NovaListaModalProps) {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-text-main/20 backdrop-blur-md flex items-center justify-center z-[100] animate-in"
      onClick={onClose}
    >
      <div 
        className="bg-secondary rounded-3xl p-8 w-full max-w-md shadow-2xl border border-border relative"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-black text-text-main">Criar lista</h2>
            <p className="text-sm text-text-muted font-medium">Defina os detalhes da sua nova coleção.</p>
          </div>
          <button 
            onClick={onClose} 
            className="p-2 text-text-muted hover:text-danger transition-colors bg-primary rounded-full"
          >
            <X size={20} />
          </button>
        </div>

        <form className="space-y-6">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-text-muted uppercase tracking-wider ml-1">
              Nome da lista
            </label>
            <input 
              type="text" 
              className="w-full bg-primary border border-border text-text-main rounded-xl p-3.5 outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all placeholder:text-text-muted/40 font-medium" 
              placeholder="Ex: Rancho do Mês" 
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-text-muted uppercase tracking-wider ml-1">
              Tipo / Categoria
            </label>
            <select className="w-full bg-primary border border-border text-text-main rounded-xl p-3.5 outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent appearance-none cursor-pointer font-medium">
              {categoriasPredefinidas.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-text-muted uppercase tracking-wider ml-1">
              Teto de gastos (R$)
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted font-bold">R$</span>
              <input 
                type="number" 
                className="pl-11 w-full bg-primary border border-border text-text-main rounded-xl p-3.5 outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all font-mono" 
                placeholder="0,00" 
              />
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button 
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3.5 border border-border text-text-main rounded-xl hover:bg-primary font-bold transition-all"
            >
              Cancelar
            </button>
            <button 
              type="submit"
              className="flex-1 px-4 py-3.5 bg-accent text-white rounded-xl hover:bg-accent-hover font-bold shadow-lg shadow-accent/20 transition-all active:scale-95"
            >
              Confirmar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}