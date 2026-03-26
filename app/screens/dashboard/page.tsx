'use client';

import { useState } from "react";
import { useAuth } from "@/src/context/AuthContext";
import { useFirebase } from "@/src/hooks/useFirebase";
import { mockListas } from "@/src/data/mockdata";

import HeaderDashboard from "@/src/components/dashboard/HeaderDashboard";
import EmptyState from "@/src/components/dashboard/EmptyState";
import ListaCard from "@/src/components/dashboard/ListaCard";
import NovaListaModal from "@/src/components/dashboard/NovaListaModal";

export default function DashboardScreen() {
  const { user, isGhost } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Hook do Firebase (ignora se for Ghost)
  const { lists: firebaseLists, loading } = useFirebase(!isGhost ? user?.uid || "" : "");

  // 1. Seleciona a fonte de dados
  const listasBrutas = isGhost ? mockListas : firebaseLists;

  // 2. Normaliza e Filtra os dados para evitar erros de Propriedade (name vs nome)
  const listasFiltradas = listasBrutas
    .map((lista: any) => ({
      id: lista.id,
      nome: lista.nome || lista.name || "Sem nome",
      tipo: lista.tipo || lista.type || "Geral",
      itens: lista.itens || lista.items || [],
      tetoGastos: lista.tetoGastos || lista.spendingLimit || 0
    }))
    .filter((lista) => 
      lista.nome.toLowerCase().includes(searchTerm.toLowerCase())
    );

  if (loading && !isGhost) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-primary">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-accent"></div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto bg-primary min-h-screen">
      <HeaderDashboard 
        onSearch={(term) => setSearchTerm(term)}
        onNewList={() => setIsModalOpen(true)}
      />

      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6">
        {listasFiltradas.map((lista) => (
          /* Agora 'lista' tem exatamente o formato que o ListaCard espera */
          <ListaCard key={lista.id} lista={lista} />
        ))}

        {listasFiltradas.length === 0 && (
          <EmptyState 
            searchTerm={searchTerm}
            onClearSearch={() => setSearchTerm("")}
          />
        )}
      </div>

      <NovaListaModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}