import React, { useState } from 'react';
import { X, Activity, BarChart3, TrendingUp, Brain, Target, Search } from 'lucide-react';

interface LegendModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const LegendModal: React.FC<LegendModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'map' | 'criteria'>('criteria');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200" onClick={onClose}>
       <div className="bg-white rounded-xl shadow-2xl border border-gray-100 max-w-4xl w-full flex flex-col max-h-[90vh] overflow-hidden" onClick={e => e.stopPropagation()}>
          
          {/* Modal Header & Tabs */}
          <div className="border-b border-gray-100 p-4 flex items-center justify-between shrink-0 bg-white z-10">
             <div className="flex gap-4">
                <button 
                   onClick={() => setActiveTab('criteria')}
                   className={`pb-2 text-sm font-bold border-b-2 transition-colors ${activeTab === 'criteria' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
                >
                   Critérios & Eixos
                </button>
                <button 
                   onClick={() => setActiveTab('map')}
                   className={`pb-2 text-sm font-bold border-b-2 transition-colors ${activeTab === 'map' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
                >
                   Mapa (Quadrantes)
                </button>
             </div>
             <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
               <X size={20} />
             </button>
          </div>

          {/* Modal Content - Scrollable */}
          <div className="p-6 overflow-y-auto bg-slate-50">
             
             {/* TAB: CRITERIA */}
             {activeTab === 'criteria' && (
                <div className="grid md:grid-cols-2 gap-6">
                   
                   {/* Eixo Prontidão */}
                   <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                      <div className="flex items-center gap-3 mb-4">
                         <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                            <Activity size={20} />
                         </div>
                         <div>
                            <h3 className="text-base font-bold text-gray-900">Eixo Horizontal: Prontidão</h3>
                            <p className="text-xs text-gray-500">Entrega atual, maturidade e consistência.</p>
                         </div>
                      </div>
                      
                      <div className="space-y-4">
                         <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                            <h4 className="text-xs font-bold text-gray-700 uppercase mb-2 flex items-center gap-1">
                               <BarChart3 size={12} /> Avaliação Técnica
                            </h4>
                            <div className="space-y-2">
                               <div className="flex items-center gap-2 text-xs">
                                  <span className="w-12 font-bold text-green-600">≥ 80%</span>
                                  <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                                     <div className="h-full bg-green-500 w-[90%]"></div>
                                  </div>
                                  <span className="text-gray-600">Alta</span>
                               </div>
                               <div className="flex items-center gap-2 text-xs">
                                  <span className="w-12 font-bold text-blue-600">70-79%</span>
                                  <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                                     <div className="h-full bg-blue-500 w-[75%]"></div>
                                  </div>
                                  <span className="text-gray-600">Média</span>
                               </div>
                               <div className="flex items-center gap-2 text-xs">
                                  <span className="w-12 font-bold text-orange-600">&lt; 70%</span>
                                  <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                                     <div className="h-full bg-orange-400 w-[50%]"></div>
                                  </div>
                                  <span className="text-gray-600">Baixa</span>
                               </div>
                            </div>
                         </div>

                         <div className="text-xs text-gray-600 space-y-2">
                            <p><strong className="text-gray-800">Entrevista por Competências:</strong> Analisa atuação estratégica, tomada de decisão, liderança e visão de negócio.</p>
                            <p><strong className="text-gray-800">Percepção Qualitativa:</strong> Maturidade do time, estabilidade de processos e postura protagonista.</p>
                         </div>
                      </div>
                   </div>

                   {/* Eixo Potencial */}
                   <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                      <div className="flex items-center gap-3 mb-4">
                         <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg">
                            <TrendingUp size={20} />
                         </div>
                         <div>
                            <h3 className="text-base font-bold text-gray-900">Eixo Vertical: Potencial</h3>
                            <p className="text-xs text-gray-500">Capacidade futura e complexidade.</p>
                         </div>
                      </div>

                      <div className="space-y-4">
                         <div className="grid grid-cols-2 gap-2">
                            <div className="bg-indigo-50 p-3 rounded-lg border border-indigo-100">
                               <h4 className="text-[10px] font-bold text-indigo-800 uppercase mb-1 flex items-center gap-1">
                                  <Brain size={12} /> Personalidade
                               </h4>
                               <ul className="text-[10px] text-gray-600 list-disc pl-3 space-y-0.5">
                                  <li>Resiliência</li>
                                  <li>Dinamismo</li>
                                  <li>Proatividade</li>
                                  <li>Autoeficácia</li>
                               </ul>
                            </div>
                            <div className="bg-indigo-50 p-3 rounded-lg border border-indigo-100">
                               <h4 className="text-[10px] font-bold text-indigo-800 uppercase mb-1 flex items-center gap-1">
                                  <Target size={12} /> High Potential
                               </h4>
                               <ul className="text-[10px] text-gray-600 list-disc pl-3 space-y-0.5">
                                  <li>Learning Agility</li>
                                  <li>Pensamento Estratégico</li>
                                  <li>Iniciativa</li>
                               </ul>
                            </div>
                         </div>

                         <div className="bg-white p-3 rounded-lg border border-gray-100">
                            <h4 className="text-xs font-bold text-gray-700 uppercase mb-2 flex items-center gap-1">
                               <Search size={12} /> Evidências Comportamentais
                            </h4>
                            <div className="flex flex-wrap gap-2">
                               <span className="px-2 py-1 bg-gray-100 rounded text-[10px] text-gray-600 font-medium">Protagonismo</span>
                               <span className="px-2 py-1 bg-gray-100 rounded text-[10px] text-gray-600 font-medium">Visão Ampliada</span>
                               <span className="px-2 py-1 bg-gray-100 rounded text-[10px] text-gray-600 font-medium">Evolução Rápida</span>
                               <span className="px-2 py-1 bg-gray-100 rounded text-[10px] text-gray-600 font-medium">Inteligência Situacional</span>
                            </div>
                         </div>
                      </div>
                   </div>

                </div>
             )}

             {/* TAB: MAP */}
             {activeTab === 'map' && (
                <div className="space-y-6">
                   <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                       <LegendItem color="bg-emerald-500" title="Sucessores / Topo" desc="Alto potencial e entrega. Prontos para novos desafios." />
                       <LegendItem color="bg-emerald-300" title="Promissores" desc="Crescimento acelerado. Merecem investimento e exposição." />
                       <LegendItem color="bg-emerald-100" title="Consistentes" desc="Boa entrega constante. Fundamental manter motivado." />
                       <LegendItem color="bg-amber-400" title="Especialistas" desc="Fundamental na função atual. Difícil substituição técnica." />
                       <LegendItem color="bg-orange-300" title="Acompanhar" desc="Possível desajuste ou gap. Necessita plano de ação." />
                       <LegendItem color="bg-red-400" title="Risco" desc="Baixa performance e potencial. Requer decisão imediata." />
                   </div>
                   
                   <div className="p-4 bg-blue-50 rounded-lg border border-blue-100 text-sm text-blue-800 leading-relaxed">
                      <span className="font-bold block mb-1">Dica de Distribuição:</span> 
                      A distribuição saudável sugere 10-15% no topo direito (Sucessores), a maioria na faixa central (Consistentes/Promissores) e menos de 5% na faixa de risco.
                   </div>
                </div>
             )}

          </div>
          
          <div className="p-4 border-t border-gray-100 bg-gray-50 text-center shrink-0">
             <button onClick={onClose} className="px-6 py-2 bg-white border border-gray-300 rounded-lg text-sm font-bold text-gray-700 hover:bg-gray-100 transition-colors">
                Fechar
             </button>
          </div>
       </div>
    </div>
  );
};

// Helper component internal to LegendModal
const LegendItem = ({ color, title, desc }: { color: string, title: string, desc: string }) => (
  <div className="flex items-start gap-3 p-3 rounded-lg border border-gray-100 bg-white hover:border-gray-300 transition-all">
     <div className={`w-5 h-5 mt-0.5 rounded-md ${color} shadow-sm ring-1 ring-black/5 shrink-0`}></div>
     <div>
        <div className="text-sm font-bold text-gray-800 mb-0.5">{title}</div>
        <div className="text-xs text-gray-500 leading-snug">{desc}</div>
     </div>
  </div>
);

export default LegendModal;