'use client';

import BarraFerramentas from "@/src/components/listas/BarraFerramentas";
import HeaderDetalhes from "@/src/components/listas/HeaderDetalhes";
import ItemModal from "@/src/components/listas/ItemModal";
import EditarItemModal from "@/src/components/listas/EditarItemModal";
import ResumoGrid from "@/src/components/listas/ResumoGrid";
import TabelaItens from "@/src/components/listas/TabelaItens";
import { itemCategories, mockListas } from "@/src/data/mockdata";
import { ItemFormData, ItemLista, Lista } from "@/src/types";
import React, { useState, useMemo } from "react";

export default function ListDetails({ params }: { params: Promise<{ id: string }> }) {
  console.log("=== ListDetails RENDER ==="); // LOG
  
  const resolvedParams = React.use(params);
  const id = resolvedParams.id;
  console.log("ID da lista:", id); // LOG

  const listaDados = useMemo(() => {
    const encontrada = (mockListas as Lista[]).find((l: Lista) => l.id === id);
    console.log("Lista encontrada:", encontrada?.nome); // LOG
    return encontrada || (mockListas[0] as Lista);
  }, [id]);
  
  const [itens, setItens] = useState<ItemLista[]>(
    listaDados.itens.map((i: any) => ({ 
      ...i, 
      comprado: i.comprado || false, 
      preco: i.precoUnitario || 0, 
      subtotal: (i.precoUnitario || 0) * i.quantidade 
    }))
  );
  
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [itemParaEditar, setItemParaEditar] = useState<ItemLista | null>(null);

  console.log("isModalOpen:", isModalOpen); // LOG
  console.log("isEditModalOpen:", isEditModalOpen); // LOG
  console.log("itemParaEditar:", itemParaEditar?.produto); // LOG

  // Cálculos memoizados
  const totalPrevisto = useMemo(() => 
    itens.reduce((acc, curr) => acc + (curr.preco * curr.quantidade), 0), 
  [itens]);

  const marcados = itens.filter(i => i.comprado).length;
  const faltam = itens.length - marcados;
  const progresso = itens.length > 0 ? (marcados / itens.length) * 100 : 0;
  
  const estouro = listaDados.tetoGastos && totalPrevisto > listaDados.tetoGastos 
    ? totalPrevisto - listaDados.tetoGastos 
    : 0;

  const itensFiltrados = useMemo(() => 
    itens.filter(item => 
      item.produto.toLowerCase().includes(searchTerm.toLowerCase())
    ), [itens, searchTerm]
  );

  // Handlers
  const toggleItem = (itemId: string) => {
    console.log("Toggle item:", itemId); // LOG
    setItens(itens.map(i => i.id === itemId ? { ...i, comprado: !i.comprado } : i));
  };

  const handlePrecoChange = (itemId: string, valor: string) => {
    console.log("Preço change:", itemId, valor); // LOG
    const v = parseFloat(valor) || 0;
    setItens(itens.map(i => i.id === itemId ? { ...i, preco: v, subtotal: v * i.quantidade } : i));
  };

  const handleQuantidadeChange = (itemId: string, valor: string) => {
    console.log("Quantidade change:", itemId, valor); // LOG
    const v = parseFloat(valor) || 0;
    setItens(itens.map(i => i.id === itemId ? { ...i, quantidade: v, subtotal: i.preco * v } : i));
  };

  const handleEditItem = (itemId: string) => {
    console.log("Edit item clicado:", itemId); // LOG
    const item = itens.find(i => i.id === itemId);
    console.log("Item encontrado para edição:", item); // LOG
    if (item) {
      setItemParaEditar(item);
      setIsEditModalOpen(true);
      console.log("setIsEditModalOpen(true) chamado"); // LOG
    }
  };

  const handleSaveEdit = (itemId: string, novoProduto: string, novaCategoria: string) => {
    console.log("Salvando edição:", itemId, novoProduto, novaCategoria); // LOG
    setItens(itens.map(i => 
      i.id === itemId 
        ? { ...i, produto: novoProduto, categoria: novaCategoria } 
        : i
    ));
  };

  const handleDeleteItem = (itemId: string) => {
    console.log("Delete item:", itemId); // LOG
    if (confirm("Tem certeza que deseja excluir este item?")) {
      setItens(itens.filter(i => i.id !== itemId));
    }
  };

  const handleAddItem = () => {
    console.log("Add item clicado"); // LOG
    setIsModalOpen(true);
  };

  const handleSaveItem = (formData: ItemFormData) => {
    console.log("Salvando novo item:", formData); // LOG
    const novoItem: ItemLista = {
      id: `i${Date.now()}`,
      produto: formData.produto,
      categoria: formData.categoria,
      quantidade: formData.quantidade,
      precoUnitario: formData.precoUnitario,
      preco: formData.precoUnitario,
      subtotal: formData.precoUnitario * formData.quantidade,
      comprado: false
    };

    setItens([...itens, novoItem]);
    setIsModalOpen(false);
  };

  const handleSearch = (term: string) => {
    console.log("Search term:", term); // LOG
    setSearchTerm(term);
  };

  return (
    <div className="p-8 max-w-7xl mx-auto animate-in fade-in duration-500 bg-primary min-h-screen">
      <HeaderDetalhes 
        nome={listaDados.nome}
        tipo={listaDados.tipo}
        totalItens={itens.length}
        progresso={progresso}
      />

      <ResumoGrid 
        marcados={marcados}
        faltam={faltam}
        totalPrevisto={totalPrevisto}
        estouro={estouro}
        tetoGastos={listaDados.tetoGastos}
      />

      <BarraFerramentas 
        onSearch={handleSearch}
        onAddItem={handleAddItem}
      />

      <TabelaItens 
        itens={itensFiltrados}
        onToggleItem={toggleItem}
        onPrecoChange={handlePrecoChange}
        onQuantidadeChange={handleQuantidadeChange}
        onEditItem={handleEditItem}
        onDeleteItem={handleDeleteItem}
      />

      {/* Modal de Adicionar Item */}
      {isModalOpen && (
        <ItemModal 
          isOpen={isModalOpen}
          onClose={() => {
            console.log("Fechando modal de adicionar"); // LOG
            setIsModalOpen(false);
          }}
          onSave={handleSaveItem}
          categorias={itemCategories}
        />
      )}

      {/* Modal de Editar Item */}
      {isEditModalOpen && itemParaEditar && (
        <EditarItemModal 
          isOpen={isEditModalOpen}
          onClose={() => {
            console.log("Fechando modal de editar"); // LOG
            setIsEditModalOpen(false);
            setItemParaEditar(null);
          }}
          onSave={handleSaveEdit}
          item={itemParaEditar}
          categorias={itemCategories}
        />
      )}
    </div>
  );
}