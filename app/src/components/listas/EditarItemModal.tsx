"use client";

import { useState, useEffect } from "react";
import { X, Edit3 } from "lucide-react";

interface EditarItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (itemId: string, novoProduto: string, novaCategoria: string) => void;
  item: {
    id: string;
    produto: string;
    categoria: string;
  } | null;
  categorias: string[];
}

export default function EditarItemModal({ isOpen, onClose, onSave, item, categorias }: EditarItemModalProps) {
  const [produto, setProduto] = useState("");
  const [categoria, setCategoria] = useState("");

  useEffect(() => {
    if (item) {
      setProduto(item.produto);
      setCategoria(item.categoria);
    }
  }, [item]);

  if (!isOpen || !item) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!produto.trim()) {
      alert("Por favor, preencha o nome do produto.");
      return;
    }

    onSave(item.id, produto, categoria);
    onClose();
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
              <Edit3 size={24} />
            </div>
            <h2 className="text-2xl font-black text-text-main">Editar item</h2>
          </div>
          <button onClick={onClose} className="p-2 text-text-muted hover:text-danger transition-colors bg-primary rounded-full">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-text-muted uppercase tracking-wider ml-1">
              Nome do Produto
            </label>
            <input 
              type="text" 
              required
              className="w-full bg-primary border border-border text-text-main rounded-xl p-3.5 outline-none focus:border-accent transition-all font-medium"
              placeholder="Ex: Leite Integral"
              value={produto}
              onChange={e => setProduto(e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-text-muted uppercase tracking-wider ml-1">
              Categoria
            </label>
            <select 
              className="w-full bg-primary border border-border text-text-main rounded-xl p-3.5 outline-none appearance-none cursor-pointer font-medium"
              value={categoria}
              onChange={e => setCategoria(e.target.value)}
            >
              {categorias.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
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
              Salvar alterações
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}