import React, { useRef, useState } from 'react';
import { GridDensity } from '../types';
import { 
  Grid2X2, Minus, Maximize2, Info, Plus, Save, Upload, 
  FolderOpen, Lock, Link, FileJson, Pencil, Check, 
  PieChart, Printer, Eye, EyeOff, Camera, CopyPlus 
} from 'lucide-react';

interface HeaderProps {
  density: GridDensity;
  setDensity: (density: GridDensity) => void;
  showRoleAndDept: boolean;
  setShowRoleAndDept: (show: boolean) => void;
  onOpenLegend: () => void;
  onOpenAnalytics: () => void;
  employeeCount: number;
  onPrint: () => void;
  onAddEmployee: () => void;
  matrixName: string;
  setMatrixName: (name: string) => void;
  onSaveLocal: () => void;
  onSaveAs: () => void;
  onLoadLocal: () => void;
  onExportJSON: () => void;
  onImportJSON: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onShare: () => void;
  onCopyImage: () => void;
  readOnly: boolean;
  onExitReadOnly: () => void;
}

const Header: React.FC<HeaderProps> = ({ 
  density, 
  setDensity,
  showRoleAndDept,
  setShowRoleAndDept, 
  onOpenLegend,
  onOpenAnalytics,
  employeeCount, 
  onPrint, 
  onAddEmployee,
  matrixName,
  setMatrixName,
  onSaveLocal,
  onSaveAs,
  onLoadLocal,
  onExportJSON,
  onImportJSON,
  onShare,
  onCopyImage,
  readOnly,
  onExitReadOnly
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // Title editing state
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [showSavedFeedback, setShowSavedFeedback] = useState(false);

  const handleDensityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = parseInt(e.target.value);
      if (val === 1) setDensity('compact');
      if (val === 2) setDensity('normal');
      if (val === 3) setDensity('detailed');
  };

  const getDensityValue = () => {
      if (density === 'compact') return 1;
      if (density === 'normal') return 2;
      return 3;
  };

  const handleTitleSubmit = () => {
    setIsEditingTitle(false);
    if (matrixName.trim() === "") setMatrixName("Minha Matriz Nine Box");
    setShowSavedFeedback(true);
    setTimeout(() => setShowSavedFeedback(false), 2000);
  };

  // Common style for toolbar buttons to ensure consistent identity
  const btnStyle = "p-1.5 text-gray-600 hover:text-blue-600 hover:bg-white rounded-md transition-all";

  return (
    <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-4 shrink-0 z-30 shadow-sm relative">
        {/* Logo & Title Input */}
        <div className="flex items-center gap-3 flex-1 min-w-0 mr-4">
          <div className={`p-1.5 rounded-md text-white shadow-sm shrink-0 ${readOnly ? 'bg-gray-500' : 'bg-blue-600'}`}>
            {readOnly ? <Lock size={20} /> : <Grid2X2 size={20} />}
          </div>
          
          <div className="flex flex-col min-w-0 w-full max-w-md">
             {readOnly ? (
                <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-gray-400 uppercase tracking-wider text-[10px]">Modo Leitura</span>
                    <h1 className="text-lg font-bold text-gray-800 leading-none truncate" title={matrixName}>{matrixName || "Matriz Sem Nome"}</h1>
                </div>
             ) : (
                <div className="flex items-center gap-2 group relative">
                    {isEditingTitle ? (
                        <input 
                           autoFocus
                           type="text" 
                           value={matrixName}
                           onChange={(e) => setMatrixName(e.target.value)}
                           onBlur={handleTitleSubmit}
                           onKeyDown={(e) => e.key === 'Enter' && handleTitleSubmit()}
                           placeholder="Nome da Matriz"
                           className="text-lg font-bold text-gray-800 placeholder-gray-300 border-b-2 border-blue-500 bg-transparent focus:outline-none p-0 w-full truncate py-0.5"
                        />
                    ) : (
                        <div 
                            onClick={() => setIsEditingTitle(true)}
                            className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 px-2 py-1 -ml-2 rounded-lg transition-all border border-transparent hover:border-gray-200"
                        >
                            <h1 className="text-lg font-bold text-gray-800 truncate select-none">
                                {matrixName || "Clique para nomear"}
                            </h1>
                            <Pencil size={14} className="text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                    )}
                    
                    {/* Saved Feedback Indicator */}
                    {showSavedFeedback && !isEditingTitle && (
                       <span className="absolute left-full ml-3 flex items-center gap-1.5 text-xs text-green-600 font-bold bg-green-50 px-2 py-0.5 rounded-full border border-green-100 animate-in fade-in slide-in-from-left-2 duration-300 whitespace-nowrap">
                           <Check size={12} strokeWidth={3} />
                           Salvo
                       </span>
                    )}
                </div>
             )}
          </div>
        </div>

        {/* Action Controls - Added 'no-export' class to exclude from screenshot */}
        <div className="flex items-center gap-2 md:gap-4 no-export">
           
           {/* Visual Controls (Density + Visibility) */}
           <div className="hidden md:flex items-center gap-2 bg-slate-50 rounded-full px-2 py-1 border border-slate-200">
               <button 
                  onClick={() => setShowRoleAndDept(!showRoleAndDept)} 
                  className={`p-1 rounded-full transition-colors ${showRoleAndDept ? 'text-blue-600 bg-blue-50 hover:bg-blue-100' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'}`}
                  title={showRoleAndDept ? "Ocultar Cargo/Departamento" : "Mostrar Cargo/Departamento"}
               >
                   {showRoleAndDept ? <Eye size={14} /> : <EyeOff size={14} />}
               </button>
               <div className="w-px h-3 bg-gray-300 mx-1"></div>
               <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-gray-400 uppercase flex items-center gap-1 cursor-default" onClick={() => setDensity('compact')}>
                     <Minus size={10} />
                  </span>
                  <input 
                    type="range" 
                    min="1" 
                    max="3" 
                    step="1"
                    value={getDensityValue()}
                    onChange={handleDensityChange}
                    className="w-16 h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600 hover:accent-blue-700"
                  />
                  <span className="text-[10px] font-bold text-gray-400 uppercase flex items-center gap-1 cursor-default" onClick={() => setDensity('detailed')}>
                     <Maximize2 size={10} />
                  </span>
               </div>
           </div>
           
           {/* Actions Toolbar Groups */}
           {!readOnly && (
               <div className="flex items-center gap-2">
                  {/* GRUPO 1: LOCAL (Abrir, Salvar, Salvar Como) */}
                  <div className="flex items-center bg-slate-50 rounded-lg p-1 border border-slate-200 shadow-sm" title="Arquivos Locais">
                      <button onClick={onLoadLocal} className={btnStyle} title="Abrir">
                          <FolderOpen size={16} />
                      </button>
                      <button onClick={onSaveLocal} className={btnStyle} title="Salvar">
                          <Save size={16} />
                      </button>
                      <button onClick={onSaveAs} className={btnStyle} title="Salvar Como...">
                          <CopyPlus size={16} />
                      </button>
                  </div>

                  {/* GRUPO 2: COMPARTILHAMENTO */}
                  <div className="flex items-center bg-slate-50 rounded-lg p-1 border border-slate-200 shadow-sm" title="Compartilhar Link">
                      <button onClick={onShare} className={btnStyle} title="Compartilhar Link">
                          <Link size={16} />
                      </button>
                  </div>
                  
                  {/* GRUPO 3: BACKUP (JSON Export/Import) - Identidade Unificada */}
                  <div className="flex items-center bg-slate-50 rounded-lg p-1 border border-slate-200 shadow-sm" title="Backup (JSON)">
                      <button onClick={onExportJSON} className={btnStyle} title="Baixar Backup (.json)">
                          <FileJson size={16} />
                      </button>
                      <button onClick={() => fileInputRef.current?.click()} className={btnStyle} title="Restaurar Backup (.json)">
                          <Upload size={16} />
                      </button>
                      <input type="file" ref={fileInputRef} onChange={onImportJSON} accept=".json" className="hidden" />
                  </div>
               </div>
           )}

           <div className="h-6 w-px bg-gray-200 mx-1"></div>
           
           <div className="flex items-center gap-1">
               <button onClick={onCopyImage} className="p-1.5 text-gray-500 hover:text-emerald-600 hover:bg-emerald-50 rounded-md transition-all" title="Copiar Imagem">
                 <Camera size={20} />
               </button>

               <button onClick={onOpenAnalytics} className="p-1.5 text-gray-500 hover:text-purple-600 hover:bg-purple-50 rounded-md transition-all" title="Analytics">
                 <PieChart size={20} />
               </button>

               <button onClick={onOpenLegend} className="p-1.5 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-all" title="Legenda">
                 <Info size={20} />
               </button>

               <button
                onClick={onPrint}
                className="p-1.5 text-gray-500 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-all"
                title="Imprimir"
              >
                <Printer size={20} />
              </button>
           </div>
          
          {!readOnly && (
              <button
                onClick={onAddEmployee}
                className="bg-blue-600 hover:bg-blue-700 text-white pl-2 pr-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 transition-all shadow-md shadow-blue-200 hover:shadow-blue-300 print:hidden uppercase"
              >
                <Plus size={14} />
                Adicionar
              </button>
          )}
        </div>
    </header>
  );
};

export default Header;