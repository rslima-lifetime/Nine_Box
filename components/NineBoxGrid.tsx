
import React, { useState } from 'react';
import { Employee, BOX_DEFINITIONS, GridDensity } from '../types';
import { Trash2, Plus, Users, FileText, Copy } from 'lucide-react';

interface NineBoxGridProps {
  employees: Employee[];
  density: GridDensity;
  showRoleAndDept: boolean; // New prop
  onDelete: (id: string) => void;
  onDuplicate: (id: string) => void;
  onMove: (id: string, newX: 1|2|3, newY: 1|2|3) => void;
  onQuickAdd: (x: 1|2|3, y: 1|2|3) => void;
  onEdit: (employee: Employee) => void;
  readOnly?: boolean;
}

const NineBoxGrid: React.FC<NineBoxGridProps> = ({ employees, density, showRoleAndDept, onDelete, onDuplicate, onMove, onQuickAdd, onEdit, readOnly = false }) => {
  const [draggedId, setDraggedId] = useState<string | null>(null);

  // Helper to get employees for a specific coordinate
  const getEmployeesInBox = (x: number, y: number) => {
    return employees.filter(e => e.readiness === x && e.potential === y);
  };

  const handleDragStart = (e: React.DragEvent, id: string) => {
    if (readOnly) return;
    setDraggedId(id);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', id);
  };

  const handleDragOver = (e: React.DragEvent) => {
    if (readOnly) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent, x: 1|2|3, y: 1|2|3) => {
    if (readOnly) return;
    e.preventDefault();
    const id = e.dataTransfer.getData('text/plain');
    if (id) {
      onMove(id, x, y);
    }
    setDraggedId(null);
  };

  // Helper to determine styling based on density
  const getBoxStyles = () => {
    // Define styles per density level
    switch (density) {
        case 'compact': // Nível 1: Avatar Pequeno + Nome (Compacto)
            return {
                cardClass: "w-20 p-1.5 rounded-lg border border-transparent hover:bg-white hover:shadow-sm hover:scale-105 transition-all flex flex-col items-center justify-start bg-white/40",
                imgClass: "w-10 h-10 rounded-full border-2 border-white shadow-sm object-cover",
                textContainerClass: "block mt-1 w-full px-0.5",
                nameClass: "text-[9px] font-bold leading-tight truncate w-full text-center text-gray-800",
                roleClass: "hidden", // Compact always hides role
                deleteBtnClass: "hidden", 
                duplicateBtnClass: "hidden",
                gapClass: "gap-1",
                indicatorClass: "w-2.5 h-2.5 right-0 bottom-0 border-white border"
            };
        case 'normal': // Nível 2: Avatar Médio + Nome Abreviado (Sem cargo)
            return {
                cardClass: "w-32 p-2 rounded-lg", 
                imgClass: "w-16 h-16 rounded-full border-2 border-white shadow-sm mb-1.5 object-cover",
                textContainerClass: "block",
                nameClass: "text-[11px] font-bold leading-tight truncate w-full",
                roleClass: "hidden", // Normal currently hides role in this design
                deleteBtnClass: "top-0.5 right-0.5 p-0.5",
                duplicateBtnClass: "top-0.5 right-6 p-0.5",
                gapClass: "gap-2",
                indicatorClass: "w-3.5 h-3.5 right-1 bottom-1 border-white border"
            };
        case 'detailed': // Nível 3: Completo (Grande, Nome Completo)
        default:
            return {
                cardClass: "w-40 p-3 rounded-xl",
                imgClass: "w-20 h-20 rounded-full border-4 border-white shadow-md mb-2 object-cover",
                textContainerClass: "block",
                nameClass: "text-sm font-bold leading-tight truncate w-full mb-0.5",
                roleClass: "text-[11px] text-gray-500 truncate w-full leading-none",
                deleteBtnClass: "top-1 right-1 p-1",
                duplicateBtnClass: "top-1 right-8 p-1",
                gapClass: "gap-3",
                indicatorClass: "w-4 h-4 right-2 bottom-2 border-white border-2"
            };
    }
  };

  const styles = getBoxStyles();

  // Helper function to get dynamic avatar
  const getAvatarUrl = (name: string, url?: string) => {
    // If user provided a custom URL (that isn't our auto-generated one), use it.
    if (url && url.trim() !== '' && !url.includes('ui-avatars.com')) {
        return url;
    }
    // Otherwise, generate it dynamically based on the current name
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random&color=fff&size=128&bold=true`;
  };

  // Helper to match dot color to the box theme
  const getIndicatorColor = (x: number, y: number) => {
      // Logic based on BOX_DEFINITIONS colors but slightly stronger for visibility
      if (y === 3) return 'bg-emerald-500'; // Top row (Greens)
      if (x === 1 && y === 1) return 'bg-red-500'; // Risk
      if (y === 1 && x === 2) return 'bg-orange-400'; // Watch
      if (y === 1 && x === 3) return 'bg-amber-500'; // Specialist
      if (y === 2 && x === 1) return 'bg-amber-400'; // Developing
      return 'bg-emerald-400'; // Middle/Center (Consistents)
  };

  const renderBox = (x: 1|2|3, y: 1|2|3) => {
    const boxEmployees = getEmployeesInBox(x, y);
    const def = BOX_DEFINITIONS.find(b => b.x === x && b.y === y);
    if (!def) return <div key={`${x}-${y}`} className="bg-gray-100"></div>;
    
    // Determine indicator color once for this box
    const indicatorColor = getIndicatorColor(x, y);

    return (
      <div 
        key={`${x}-${y}`} 
        className={`relative p-2 flex flex-col ${def.colorClass} transition-all hover:brightness-[0.97] group overflow-hidden min-h-0 border-2 border-transparent ${!readOnly && 'hover:border-black/5 hover:z-10'}`}
        onDragOver={handleDragOver}
        onDrop={(e) => handleDrop(e, x, y)}
      >
        {/* Box Header */}
        <div className="w-full flex items-center justify-between mb-2 z-10 shrink-0 px-1 pt-1">
          <div className="w-4"></div>
          <h3 className={`font-extrabold text-[11px] uppercase tracking-wider ${def.textColorClass} opacity-80 text-center px-1`}>
            {def.title}
          </h3>
          {!readOnly ? (
              <button 
                onClick={() => onQuickAdd(x, y)}
                className={`w-4 h-4 flex items-center justify-center rounded-full bg-white/30 hover:bg-white/60 text-current transition-colors opacity-0 group-hover:opacity-100`}
                title="Adicionar aqui"
              >
                 <Plus size={10} strokeWidth={3} />
              </button>
          ) : <div className="w-4"></div>}
        </div>

        {/* Employee List */}
        <div className={`flex-1 overflow-y-auto overflow-x-hidden flex flex-wrap content-start items-start justify-center ${styles.gapClass} pb-2 scrollbar-hide`}>
          {boxEmployees.map(emp => (
            <div 
              key={emp.id} 
              draggable={!readOnly}
              onDragStart={(e) => handleDragStart(e, emp.id)}
              onClick={() => onEdit(emp)}
              className={`
                relative flex flex-col items-center justify-center bg-white shadow-sm border border-black/5 
                transition-all cursor-pointer group/card text-center
                ${!readOnly ? 'hover:shadow-md active:cursor-grabbing hover:-translate-y-0.5' : 'cursor-default'}
                ${draggedId === emp.id ? 'opacity-50' : 'opacity-100'}
                ${styles.cardClass}
              `}
              title={`${emp.name} - ${emp.role}${emp.notes ? `\n\nObservações: ${emp.notes}` : ''}`}
            >
               {!readOnly && (
               <>
                   {/* Duplicate Button */}
                   <button 
                      onClick={(e) => { e.stopPropagation(); onDuplicate(emp.id); }}
                      className={`absolute opacity-0 group-hover/card:opacity-100 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-full transition-all z-20 ${styles.duplicateBtnClass}`}
                      title="Duplicar"
                   >
                      <Copy size={10} />
                   </button>

                   {/* Delete Button */}
                   <button 
                      onClick={(e) => { e.stopPropagation(); onDelete(emp.id); }}
                      className={`absolute opacity-0 group-hover/card:opacity-100 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all z-20 ${styles.deleteBtnClass}`}
                      title="Excluir"
                   >
                      <Trash2 size={10} />
                   </button>
               </>
               )}

               {/* Note Indicator (if has notes) */}
               {emp.notes && (
                  <div className="absolute top-1 left-1 z-20 text-blue-500 bg-white/80 rounded-full p-0.5 shadow-sm opacity-60 group-hover/card:opacity-100">
                    <FileText size={8} />
                  </div>
               )}

              {/* Photo */}
              <div className="relative pointer-events-none select-none">
                 <img 
                    src={getAvatarUrl(emp.name, emp.imageUrl)} 
                    alt={emp.name} 
                    className={`bg-gray-50 ${styles.imgClass}`}
                 />
                 {/* Status Indicator Dot - Matches Box Theme now */}
                 <div 
                    className={`absolute rounded-full ${styles.indicatorClass} ${indicatorColor}`}
                    title={`Status: ${def.title}`}
                 ></div>
              </div>

              {/* Text Info */}
              <div className={`flex flex-col w-full z-10 ${styles.textContainerClass}`}>
                <span className={`text-gray-900 ${styles.nameClass || ''}`}>
                    {density === 'detailed' 
                        ? emp.name 
                        : `${emp.name.split(' ')[0]} ${emp.name.split(' ')[1] ? emp.name.split(' ')[1].charAt(0) + '.' : ''}`
                    }
                </span>
                
                {/* Role and Department - Conditionally Rendered */}
                {showRoleAndDept && (
                    <>
                        <span className={`font-medium ${styles.roleClass || ''}`}>{emp.role}</span>
                        {density === 'detailed' && emp.department && (
                           <span className="text-[10px] text-gray-400 truncate w-full leading-tight mt-0.5">{emp.department}</span>
                        )}
                    </>
                )}
              </div>
            </div>
          ))}
          
          {/* Drop Target Hint (Empty State) */}
          {boxEmployees.length === 0 && !readOnly && (
             <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 group-hover:opacity-10">
                <span className="text-3xl font-thin opacity-50">+</span>
             </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div id="nine-box-container" className="relative w-full h-full pl-16 pb-20 bg-white rounded-lg shadow-none border-none overflow-hidden flex flex-col">
      
      {/* Y-Axis Label */}
      <div className="absolute left-0 top-0 bottom-20 w-12 flex items-center justify-center bg-blue-700 text-white rounded-tl-lg rounded-bl-lg z-20 shadow-md">
        <span className="-rotate-90 whitespace-nowrap font-black tracking-[0.2em] text-lg uppercase opacity-95">
          Potencial
        </span>
      </div>

      {/* Grid Container */}
      <div className="grid grid-cols-3 grid-rows-3 gap-1 w-full h-full p-1 bg-gray-100 flex-1 select-none relative rounded-sm">
        {renderBox(1, 3)}
        {renderBox(2, 3)}
        {renderBox(3, 3)}
        {renderBox(1, 2)}
        {renderBox(2, 2)}
        {renderBox(3, 2)}
        {renderBox(1, 1)}
        {renderBox(2, 1)}
        {renderBox(3, 1)}
        
        {/* Empty State Overlay - Updated to be non-blocking with pointer-events-none */}
        {employees.length === 0 && !readOnly && (
          <div className="absolute inset-0 z-40 flex items-center justify-center bg-slate-100/5 pointer-events-none animate-in fade-in duration-500">
             <div className="bg-white p-8 rounded-2xl shadow-xl flex flex-col items-center border border-gray-100 max-w-sm text-center pointer-events-auto">
                 <div className="bg-blue-50 p-4 rounded-full mb-4">
                     <Users size={32} className="text-blue-600" />
                 </div>
                 <h3 className="text-lg font-bold text-gray-800 mb-2">Matriz Pronta</h3>
                 <p className="text-gray-500 mb-6 text-sm">
                    Sua matriz está vazia. Comece a mapear o seu time adicionando colaboradores pelo botão abaixo ou <strong>clique no (+) de um quadrante</strong> para classificar diretamente.
                 </p>
                 <button 
                    onClick={() => onQuickAdd(2, 2)}
                    className="bg-blue-600 text-white px-6 py-2.5 rounded-lg font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 flex items-center gap-2"
                 >
                    <Plus size={18} />
                    Adicionar Colaborador
                 </button>
             </div>
          </div>
        )}
      </div>

      {/* X-Axis Label */}
      <div className="absolute bottom-0 left-16 right-0 h-11 flex items-center justify-center bg-blue-600 text-white rounded-br-lg z-20 shadow-md">
        <span className="font-black tracking-[0.2em] text-lg uppercase opacity-95">
          Prontidão
        </span>
      </div>

      {/* X-Axis Scale Labels */}
      <div className="absolute bottom-12 left-16 right-0 flex justify-between px-2 py-1 text-xs font-extrabold text-gray-800 z-10">
        <span className="w-1/3 text-center">BAIXA</span>
        <span className="w-1/3 text-center">MÉDIA</span>
        <span className="w-1/3 text-center">ALTA</span>
      </div>

       {/* Y-Axis Scale Labels */}
       <div className="absolute top-0 bottom-20 left-12 w-4 flex flex-col justify-between py-6 text-xs font-extrabold text-gray-800 z-10 pointer-events-none">
          <div className="h-1/3 flex items-center justify-center -rotate-90">ALTA</div>
          <div className="h-1/3 flex items-center justify-center -rotate-90">MÉDIA</div>
          <div className="h-1/3 flex items-center justify-center -rotate-90">BAIXA</div>
       </div>

    </div>
  );
};

export default NineBoxGrid;
