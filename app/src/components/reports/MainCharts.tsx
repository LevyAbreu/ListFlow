'use client';

import React, { useMemo, useState, useEffect } from "react";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend 
} from 'recharts';
import { calcularDadosMensais, calcularCategorias } from "@/src/utils/relatoriosUtils";

const COLORS = ['#22C55E', '#3B82F6', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];

export default function MainCharts() {
  const dadosMensais = useMemo(() => calcularDadosMensais(), []);
  const dadosCategorias = useMemo(() => calcularCategorias(), []);
  
  // Estado para controlar se é mobile
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Função para checar o tamanho da tela
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    // Executa ao montar
    checkMobile();

    // Opcional: Adicionar listener para redimensionamento
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-8 mb-10">
      
      {/* Gráfico de Evolução Mensal */}
      <div className="lg:col-span-2 bg-secondary p-5 md:p-8 rounded-2xl md:rounded-[2.5rem] border border-border shadow-sm">
        <div className="mb-6 md:mb-8">
          <h3 className="text-lg md:text-xl font-black text-text-main tracking-tight">Evolução Mensal</h3>
          <p className="text-xs md:text-sm text-text-muted font-medium">Comparativo de gastos por mês</p>
        </div>

        <div className="h-64 md:h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={dadosMensais} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.1} />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 'bold' }} 
                dy={10}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#94a3b8', fontSize: 10 }} 
              />
              <Tooltip 
                cursor={{ fill: 'rgba(59, 130, 246, 0.05)' }}
                contentStyle={{ 
                  backgroundColor: '#1e293b', 
                  borderRadius: '12px', 
                  border: '1px solid #334155',
                  fontSize: '12px'
                }}
              />
              <Bar 
                dataKey="total" 
                fill="#3B82F6" 
                radius={[4, 4, 0, 0]} 
                // Agora usa o estado isMobile com segurança
                barSize={isMobile ? 24 : 40}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Gráfico de Distribuição por Categoria */}
      <div className="bg-secondary p-5 md:p-8 rounded-2xl md:rounded-[2.5rem] border border-border shadow-sm flex flex-col">
        <div className="mb-4 md:mb-6">
          <h3 className="text-lg md:text-xl font-black text-text-main tracking-tight">Categorias</h3>
          <p className="text-xs md:text-sm text-text-muted font-medium">Distribuição percentual</p>
        </div>

        <div className="h-64 md:h-72 w-full flex-1">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={dadosCategorias}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={75}
                paddingAngle={6}
                dataKey="value"
                // Usa o estado para esconder labels no mobile
                label={!isMobile ? ({ name, value }) => `${name}: ${value}%` : false}
              >
                {dadosCategorias.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', borderRadius: '12px', border: 'none', fontSize: '12px' }}
              />
              <Legend 
                verticalAlign="bottom" 
                height={36} 
                iconType="circle"
                wrapperStyle={{ fontSize: '11px', fontWeight: 'bold', paddingTop: '10px' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
}