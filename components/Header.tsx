
import React, { useRef, useState } from 'react';
import { GridDensity } from '../types';
import { 
  Grid2X2, Minus, Maximize2, Info, Plus, Save, Upload, 
  FolderOpen, Lock, Link, FileJson, Pencil, Check, 
  PieChart, Printer, Eye, EyeOff, Camera, CopyPlus, UserPlus 
} from 'lucide-react';

interface HeaderProps {
  density: GridDensity;
  setDensity: (density: GridDensity) => void;
  showRoleAndDept: boolean;
  setShowRoleAndDept: (show: boolean) => void;
  onOpenLegend: () => void;
  onOpenAnalytics: () => void;
  onOpenBulkImport: () => void; // Nova prop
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
  onOpenBulkImport,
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

  const btnStyle = "p-1.5 text-gray-600 hover:text-blue-600 hover:bg-white rounded-md transition-all";

  return (
    <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-4 shrink-0 z-30 shadow-sm relative">
        <div className="flex items-center gap-3 flex-1 min-w-0 mr-4">
          <div className={`p-1.5 rounded-md text-white shadow-sm shrink-0 ${readOnly ? 'bg-gray-500' : 'bg-blue-600'}`}>
            {readOnly ? <Lock size={20} /> : <Grid2X2 size={20} />}
          </div>
          
          <div className="flex flex-col min-w-0 w-full max-w-md">
             {readOnly ? (
                <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-gray-400 uppercase tracking-wider text-[10px]">Modo Leitura</span>
                    <h1 className="text-lg font-bold text-gray-800 leading-none truncate">{matrixName}</h1>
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
                           className="text-lg font-bold text-gray-800 border-b-2 border-blue-500 bg-transparent focus:outline-none p-0 w-full py-0.5"
                        />
                    ) : (
                        <div onClick={() => setIsEditingTitle(true)} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 px-2 py-1 -ml-2 rounded-lg transition-all border border-transparent hover:border-gray-200">
                            <h1 className="text-lg font-bold text-gray-800 truncate select-none">{matrixName}</h1>
                            <Pencil size={14} className="text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                    )}
                </div>
             )}
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-4 no-export">
           <div className="hidden md:flex items-center gap-2 bg-slate-50 rounded-full px-2 py-1 border border-slate-200">
               <button 
                  onClick={() => setShowRoleAndDept(!showRoleAndDept)} 
                  className={`p-1 rounded-full transition-colors ${showRoleAndDept ? 'text-blue-600 bg-blue-50 hover:bg-blue-100' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'}`}
                  title="Visibilidade de Cargo"
               >
                   {showRoleAndDept ? <Eye size={14} /> : <EyeOff size={14} />}
               </button>
               <div className="flex items-center gap-2 px-2">
                  <input type="range" min="1" max="3" step="1" value={getDensityValue()} onChange={handleDensityChange} className="w-16 h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600" />
               </div>
           </div>
           
           {!readOnly && (
               <div className="flex items-center gap-2">
                  <div className="flex items-center bg-slate-50 rounded-lg p-1 border border-slate-200">
                      <button onClick={onLoadLocal} className={btnStyle} title="Abrir"><FolderOpen size={16} /></button>
                      <button onClick={onSaveLocal} className={btnStyle} title="Salvar"><Save size={16} /></button>
                      <button onClick={onOpenBulkImport} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-md transition-all" title="Importação em Massa">
                          <UserPlus size={16} />
                      </button>
                  </div>
                  <button onClick={onShare} className={btnStyle} title="Compartilhar"><Link size={16} /></button>
               </div>
           )}

           <div className="flex items-center gap-1">
               <button onClick={onCopyImage} className={btnStyle} title="Câmera"><Camera size={18} /></button>
               <button onClick={onOpenAnalytics} className={btnStyle} title="Gráficos"><PieChart size={18} /></button>
               <button onClick={onOpenLegend} className={btnStyle} title="Ajuda"><Info size={18} /></button>
               <button onClick={onPrint} className={btnStyle} title="Imprimir"><Printer size={18} /></button>
           </div>
          
          {!readOnly && (
              <button
                onClick={onAddEmployee}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 transition-all shadow-md uppercase"
              >
                <Plus size={14} /> Adicionar
              </button>
          )}
        </div>
    </header>
  );
};

export default Header;
