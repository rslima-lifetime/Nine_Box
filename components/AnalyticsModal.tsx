import React from 'react';
import { Employee, BOX_DEFINITIONS } from '../types';
import { X, PieChart, TrendingUp, Users, Building2, BarChart2 } from 'lucide-react';

interface AnalyticsModalProps {
  isOpen: boolean;
  onClose: () => void;
  employees: Employee[];
}

const AnalyticsModal: React.FC<AnalyticsModalProps> = ({ isOpen, onClose, employees }) => {
  if (!isOpen) return null;

  const total = employees.length;
  if (total === 0) return null;

  // 1. Calculate Box Distributions
  const boxCounts = BOX_DEFINITIONS.map(def => {
      const count = employees.filter(e => e.readiness === def.x && e.potential === def.y).length;
      return {
          ...def,
          count,
          percentage: ((count / total) * 100).toFixed(1)
      };
  }).sort((a, b) => b.count - a.count); // Sort by highest count

  // 2. Calculate Axis Averages (High/Med/Low)
  const axisStats = {
      readiness: {
          high: employees.filter(e => e.readiness === 3).length,
          medium: employees.filter(e => e.readiness === 2).length,
          low: employees.filter(e => e.readiness === 1).length,
      },
      potential: {
          high: employees.filter(e => e.potential === 3).length,
          medium: employees.filter(e => e.potential === 2).length,
          low: employees.filter(e => e.potential === 1).length,
      }
  };

  // 3. Department Breakdown
  const departments: Record<string, number> = {};
  employees.forEach(e => {
      const dept = e.department ? e.department.toUpperCase() : 'N/A';
      departments[dept] = (departments[dept] || 0) + 1;
  });

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200" onClick={onClose}>
       <div className="bg-white rounded-xl shadow-2xl border border-gray-100 max-w-4xl w-full flex flex-col max-h-[90vh] overflow-hidden" onClick={e => e.stopPropagation()}>
          
          <div className="border-b border-gray-100 p-5 flex items-center justify-between shrink-0 bg-white">
             <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 text-purple-600 rounded-lg">
                    <PieChart size={24} />
                </div>
                <div>
                    <h2 className="text-xl font-bold text-gray-800">Analytics da Matriz</h2>
                    <p className="text-xs text-gray-500">Análise quantitativa e distribuição de talentos</p>
                </div>
             </div>
             <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
               <X size={24} />
             </button>
          </div>

          <div className="p-6 overflow-y-auto bg-slate-50 flex-1 space-y-6">
             
             {/* Key Metrics Row */}
             <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col items-center justify-center text-center">
                    <span className="text-3xl font-black text-blue-600">{total}</span>
                    <span className="text-xs text-gray-500 font-bold uppercase mt-1">Total Colaboradores</span>
                </div>
                <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col items-center justify-center text-center">
                    <span className="text-3xl font-black text-emerald-500">
                        {Math.round((boxCounts.find(b => b.x === 3 && b.y === 3)?.count || 0) / total * 100)}%
                    </span>
                    <span className="text-xs text-gray-500 font-bold uppercase mt-1">Sucessores (Topo)</span>
                </div>
                 <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col items-center justify-center text-center">
                    <span className="text-3xl font-black text-amber-500">
                         {Math.round((axisStats.readiness.high / total) * 100)}%
                    </span>
                    <span className="text-xs text-gray-500 font-bold uppercase mt-1">Alta Prontidão</span>
                </div>
                <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col items-center justify-center text-center">
                    <span className="text-3xl font-black text-indigo-500">
                         {Math.round((axisStats.potential.high / total) * 100)}%
                    </span>
                    <span className="text-xs text-gray-500 font-bold uppercase mt-1">Alto Potencial</span>
                </div>
             </div>

             <div className="grid md:grid-cols-2 gap-6">
                
                {/* Distribution Chart */}
                <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                    <h3 className="text-sm font-bold text-gray-800 mb-4 flex items-center gap-2">
                        <BarChart2 size={16} className="text-gray-400" />
                        Distribuição por Quadrante
                    </h3>
                    <div className="space-y-3">
                        {boxCounts.map((box) => (
                            <div key={`${box.x}-${box.y}`} className="flex items-center gap-3 text-xs">
                                <div className="w-32 font-medium text-gray-600 truncate text-right" title={box.title}>{box.title}</div>
                                <div className="flex-1 h-6 bg-gray-100 rounded-md overflow-hidden relative">
                                    <div 
                                        className={`h-full ${box.colorClass} opacity-80`} 
                                        style={{ width: `${box.percentage}%` }}
                                    ></div>
                                    <span className="absolute inset-0 flex items-center pl-2 text-[10px] font-bold text-gray-700">
                                        {box.count} ({box.percentage}%)
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Column: Axis Analysis & Departments */}
                <div className="space-y-6">
                    
                    {/* Axis Analysis */}
                    <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                         <h3 className="text-sm font-bold text-gray-800 mb-4 flex items-center gap-2">
                            <TrendingUp size={16} className="text-gray-400" />
                            Análise dos Eixos
                        </h3>
                        
                        <div className="space-y-4">
                            <div>
                                <div className="flex justify-between text-xs mb-1">
                                    <span className="font-bold text-gray-600">Prontidão (Entregas)</span>
                                </div>
                                <div className="h-4 bg-gray-100 rounded-full flex overflow-hidden">
                                    <div style={{width: `${(axisStats.readiness.low/total)*100}%`}} className="bg-red-300" title="Baixa"></div>
                                    <div style={{width: `${(axisStats.readiness.medium/total)*100}%`}} className="bg-amber-300" title="Média"></div>
                                    <div style={{width: `${(axisStats.readiness.high/total)*100}%`}} className="bg-emerald-400" title="Alta"></div>
                                </div>
                                <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                                    <span>Baixa</span>
                                    <span>Média</span>
                                    <span>Alta</span>
                                </div>
                            </div>

                             <div>
                                <div className="flex justify-between text-xs mb-1">
                                    <span className="font-bold text-gray-600">Potencial (Futuro)</span>
                                </div>
                                <div className="h-4 bg-gray-100 rounded-full flex overflow-hidden">
                                    <div style={{width: `${(axisStats.potential.low/total)*100}%`}} className="bg-red-300" title="Baixa"></div>
                                    <div style={{width: `${(axisStats.potential.medium/total)*100}%`}} className="bg-amber-300" title="Média"></div>
                                    <div style={{width: `${(axisStats.potential.high/total)*100}%`}} className="bg-emerald-400" title="Alta"></div>
                                </div>
                                 <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                                    <span>Baixa</span>
                                    <span>Média</span>
                                    <span>Alta</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Department Breakdown */}
                    {Object.keys(departments).length > 0 && (
                        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                            <h3 className="text-sm font-bold text-gray-800 mb-4 flex items-center gap-2">
                                <Building2 size={16} className="text-gray-400" />
                                Por Área / Departamento
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {Object.entries(departments).sort((a,b) => b[1] - a[1]).map(([name, count]) => (
                                    <span key={name} className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-md border border-slate-200 font-medium">
                                        {name === '' || name === 'N/A' ? 'Geral' : name}: <strong>{count}</strong>
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
             </div>

          </div>
       </div>
    </div>
  );
};

export default AnalyticsModal;