'use client';

import { useState } from "react";
import NovaListaModal from "./src/components/NovaListaModal";
import EmptyState from "./src/components/EmptyState";
import ListaCard from "./src/components/ListaCard";
import HeaderDashboard from "./src/components/HeaderDashboard";
import { mockListas } from "./src/data/mockdata";

export default function Dashboard() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Filtro de busca funcional
  const listasFiltradas = mockListas.filter(lista => 
    lista.nome.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSearch = (term: string) => {
    setSearchTerm(term);
  };

  const handleClearSearch = () => {
    setSearchTerm("");
  };

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto bg-primary min-h-screen">
      <HeaderDashboard 
        onSearch={handleSearch}
        onNewList={() => setIsModalOpen(true)}
      />

      {/* Grid Ajustado: 2 colunas no mobile, 2 no tablet, 3 no desktop */}
      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6">
        {listasFiltradas.map((lista) => (
          <ListaCard key={lista.id} lista={lista} />
        ))}

        {/* Empty State */}
        {listasFiltradas.length === 0 && (
          <EmptyState 
            searchTerm={searchTerm}
            onClearSearch={handleClearSearch}
          />
        )}
      </div>

      {/* Modal de Nova Lista */}
      <NovaListaModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}