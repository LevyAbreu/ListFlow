"use client";

import { useState } from "react";
import { X, ShoppingCart } from "lucide-react";

interface ItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (formData: any) => void;
  categorias: string[];
}

export default function ItemModal({ isOpen, onClose, onSave, categorias }: ItemModalProps) {
  const [formData, setFormData] = useState({
    produto: "",
    categoria: categorias[0] || "",
    quantidade: 1,
    precoUnitario: 0
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    setFormData({ 
      produto: "", 
      categoria: categorias[0] || "", 
      quantidade: 1,
      precoUnitario: 0 
    });
  };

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
          <div className="flex items-center gap-3">
            <div className="bg-accent/10 p-2 rounded-lg text-accent">
              <ShoppingCart size={24} />
            </div>
            <h2 className="text-2xl font-black text-text-main">Adicionar item</h2>
          </div>
          <button onClick={onClose} className="p-2 text-text-muted hover:text-danger transition-colors bg-primary rounded-full">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-text-muted uppercase tracking-wider ml-1">Nome do Produto</label>
            <input 
              type="text" 
              required
              className="w-full bg-primary border border-border text-text-main rounded-xl p-3.5 outline-none focus:border-accent transition-all font-medium"
              placeholder="Ex: Leite Integral"
              value={formData.produto}
              onChange={e => setFormData({...formData, produto: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-text-muted uppercase tracking-wider ml-1">Categoria</label>
              <select 
                className="w-full bg-primary border border-border text-text-main rounded-xl p-3.5 outline-none appearance-none cursor-pointer font-medium"
                value={formData.categoria}
                onChange={e => setFormData({...formData, categoria: e.target.value})}
              >
                {categorias.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-text-muted uppercase tracking-wider ml-1">Quantidade</label>
              <input 
                type="number" 
                min="0.01"
                step="0.01"
                className="w-full bg-primary border border-border text-text-main rounded-xl p-3.5 outline-none font-mono font-bold"
                value={formData.quantidade}
                onChange={e => setFormData({...formData, quantidade: Number(e.target.value)})}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-text-muted uppercase tracking-wider ml-1">Preço Unitário (R$)</label>
            <input 
              type="number" 
              min="0"
              step="0.01"
              className="w-full bg-primary border border-border text-text-main rounded-xl p-3.5 outline-none font-mono font-bold"
              placeholder="0,00"
              value={formData.precoUnitario}
              onChange={e => setFormData({...formData, precoUnitario: Number(e.target.value)})}
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button type="button" onClick={onClose} className="flex-1 px-4 py-3.5 border border-border text-text-main rounded-xl hover:bg-primary font-bold">
              Cancelar
            </button>
            <button type="submit" className="flex-1 px-4 py-3.5 bg-accent text-white rounded-xl hover:bg-accent-hover font-bold shadow-lg shadow-accent/20 transition-all active:scale-95">
              Adicionar item
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}