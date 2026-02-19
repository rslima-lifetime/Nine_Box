import React, { useRef } from 'react';
import { MatrixState } from '../types';
import { X, Calendar, Users, Trash2, FolderOpen, AlertCircle, Upload } from 'lucide-react';

interface SavedMatricesModalProps {
  isOpen: boolean;
  onClose: () => void;
  savedMatrices: MatrixState[];
  onLoad: (matrix: MatrixState) => void;
  onDelete: (id: string) => void;
  onImport: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const SavedMatricesModal: React.FC<SavedMatricesModalProps> = ({ 
  isOpen, 
  onClose, 
  savedMatrices, 
  onLoad, 
  onDelete,
  onImport
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const formatDate = (dateString: string) => {
    try {
      return new Date(dateString).toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return 'Data desconhecida';
    }
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onImport(e);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200" onClick={onClose}>
       <div className="bg-white rounded-xl shadow-2xl border border-gray-100 max-w-2xl w-full flex flex-col max-h-[80vh] overflow-hidden" onClick={e => e.stopPropagation()}>
          
          <div className="border-b border-gray-100 p-4 flex items-center justify-between shrink-0 bg-white">
             <div className="flex items-center gap-2 text-gray-800">
                <FolderOpen className="text-blue-600" size={24} />
                <h2 className="text-xl font-bold">Abrir Matriz</h2>
             </div>
             <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
               <X size={24} />
             </button>
          </div>

          {/* Import Section */}
          <div className="p-4 bg-gray-50 border-b border-gray-100 shrink-0">
              <button 
                 onClick={handleImportClick}
                 className="w-full flex items-center justify-center gap-2 p-3 rounded-lg border-2 border-dashed border-gray-300 bg-white text-gray-600 font-bold hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50 transition-all group shadow-sm"
              >
                  <Upload size={18} className="text-gray-400 group-hover:text-blue-600" />
                  Carregar arquivo backup (.JSON)
              </button>
              <input 
                 type="file" 
                 ref={fileInputRef} 
                 onChange={handleFileChange} 
                 accept=".json" 
                 className="hidden" 
              />
          </div>

          <div className="p-6 overflow-y-auto bg-white flex-1">
             <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Salvos no Navegador</h3>
             
             {savedMatrices.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-8 text-gray-400 border border-gray-100 rounded-lg bg-gray-50/50">
                   <FolderOpen size={32} className="mb-2 opacity-20" />
                   <p className="font-medium text-sm">Nenhuma matriz salva localmente.</p>
                </div>
             ) : (
                <div className="space-y-3">
                   {savedMatrices.map((matrix) => (
                      <div 
                        key={matrix.id} 
                        className="group bg-white border border-gray-200 hover:border-blue-400 hover:shadow-md rounded-lg p-4 transition-all flex items-center justify-between"
                      >
                         <div 
                            className="flex-1 cursor-pointer" 
                            onClick={() => onLoad(matrix)}
                         >
                            <h3 className="font-bold text-gray-800 text-base group-hover:text-blue-700 transition-colors">
                               {matrix.matrixName || "Matriz Sem Nome"}
                            </h3>
                            <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
                               <div className="flex items-center gap-1">
                                  <Users size={14} />
                                  <span>{matrix.employees.length}</span>
                               </div>
                               <div className="flex items-center gap-1">
                                  <Calendar size={14} />
                                  <span>{formatDate(matrix.lastModified)}</span>
                               </div>
                            </div>
                         </div>
                         
                         <div className="flex items-center gap-2 pl-4 border-l border-gray-100 ml-2">
                            <button 
                               onClick={() => onLoad(matrix)}
                               className="px-3 py-1.5 bg-blue-50 text-blue-600 rounded-md font-bold text-sm hover:bg-blue-100 transition-colors"
                            >
                               Abrir
                            </button>
                            <button 
                               onClick={(e) => {
                                  e.stopPropagation();
                                  if(confirm('Tem certeza que deseja excluir esta matriz?')) onDelete(matrix.id);
                               }}
                               className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors"
                               title="Excluir"
                            >
                               <Trash2 size={18} />
                            </button>
                         </div>
                      </div>
                   ))}
                </div>
             )}
          </div>
          
          <div className="p-4 bg-gray-50 border-t border-gray-200 text-xs text-gray-500 flex items-center gap-2">
             <AlertCircle size={14} className="shrink-0" />
             <span>Os dados da lista são salvos no cache deste navegador. O upload de arquivo carrega backups externos.</span>
          </div>
       </div>
    </div>
  );
};

export default SavedMatricesModal;