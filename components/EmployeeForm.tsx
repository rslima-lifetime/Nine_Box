import React, { useState } from 'react';
import { Employee } from '../types';
import { Plus, X, Link as LinkIcon, Pencil, Save, FileText, Lock, Building2 } from 'lucide-react';

interface EmployeeFormProps {
  onSave: (employee: Omit<Employee, 'id'>) => void;
  onClose: () => void;
  initialCoords?: { x: 1 | 2 | 3; y: 1 | 2 | 3 } | null;
  initialData?: Employee | null;
  readOnly?: boolean;
}

const EmployeeForm: React.FC<EmployeeFormProps> = ({ onSave, onClose, initialCoords, initialData, readOnly = false }) => {
  const [name, setName] = useState(initialData?.name || '');
  const [role, setRole] = useState(initialData?.role || '');
  const [department, setDepartment] = useState(initialData?.department || '');
  
  // If the stored URL is an auto-generated one (ui-avatars), we treat the field as empty
  const getInitialImage = () => {
      const url = initialData?.imageUrl;
      if (url && url.includes('ui-avatars.com')) return '';
      return url || '';
  };

  const [imageUrl, setImageUrl] = useState(getInitialImage());
  const [notes, setNotes] = useState(initialData?.notes || '');
  
  // Initialize with passed coords, existing data, or default to middle (2,2)
  const [readiness, setReadiness] = useState<1 | 2 | 3>(initialData?.readiness || initialCoords?.x || 2);
  const [potential, setPotential] = useState<1 | 2 | 3>(initialData?.potential || initialCoords?.y || 2);
  
  const isEditing = !!initialData;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (readOnly) return;
    onSave({
      name,
      role,
      department,
      readiness,
      potential,
      imageUrl: imageUrl.trim(),
      notes: notes.trim()
    });
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-2xl border border-gray-100 max-w-md w-full relative animate-in zoom-in-95 duration-200 my-auto max-h-[95vh] overflow-y-auto custom-scrollbar">
      <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors">
        <X size={24} />
      </button>
      
      <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <div className={`p-2 rounded-lg shadow-md ${readOnly ? 'bg-gray-500 shadow-gray-200' : isEditing ? 'bg-amber-500 shadow-amber-200' : 'bg-blue-600 shadow-blue-200'}`}>
             {readOnly ? <Lock size={20} className="text-white" /> : isEditing ? <Pencil size={20} className="text-white" /> : <Plus size={20} className="text-white" />}
        </div>
        {readOnly ? 'Visualizar Colaborador' : isEditing ? 'Editar Colaborador' : 'Novo Colaborador'}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">Nome Completo</label>
          <input
            type="text"
            required
            disabled={readOnly}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all font-medium disabled:bg-gray-50 disabled:text-gray-600"
            placeholder="Ex: Ana Silva"
            autoFocus={!readOnly}
          />
        </div>
        
        <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Cargo / Função</label>
              <input
                type="text"
                required
                disabled={readOnly}
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all disabled:bg-gray-50 disabled:text-gray-600 text-sm"
                placeholder="Ex: Gerente"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Área / Departamento</label>
              <input
                type="text"
                disabled={readOnly}
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all disabled:bg-gray-50 disabled:text-gray-600 text-sm"
                placeholder="Ex: Marketing"
              />
            </div>
        </div>

        {!readOnly && (
        <div>
           <label className="block text-sm font-bold text-gray-700 mb-1 flex items-center gap-2">
             <LinkIcon size={14} /> Link da Foto (Opcional)
           </label>
           <div className="flex gap-2">
              <input
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                placeholder="https://site.com/foto.jpg"
              />
              {imageUrl && (
                <div className="w-10 h-10 rounded-full overflow-hidden border border-gray-200 shrink-0">
                   <img src={imageUrl} alt="Preview" className="w-full h-full object-cover" onError={(e) => (e.currentTarget.style.display = 'none')} />
                </div>
              )}
           </div>
           <p className="text-[10px] text-gray-400 mt-1 ml-1">Cole a URL da imagem de perfil (LinkedIn, GitHub, etc). Deixe vazio para usar as iniciais.</p>
        </div>
        )}

        <div className="grid grid-cols-2 gap-4 pt-2">
          <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
            <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">Prontidão (X)</label>
            <select
              value={readiness}
              disabled={readOnly}
              onChange={(e) => setReadiness(Number(e.target.value) as 1|2|3)}
              className="w-full px-2 py-1.5 border border-gray-300 rounded-md focus:ring-blue-500 bg-white font-semibold text-sm disabled:bg-gray-100 disabled:text-gray-600"
            >
              <option value={1}>1 - Baixa</option>
              <option value={2}>2 - Média</option>
              <option value={3}>3 - Alta</option>
            </select>
          </div>
          
          <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
            <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">Potencial (Y)</label>
            <select
              value={potential}
              disabled={readOnly}
              onChange={(e) => setPotential(Number(e.target.value) as 1|2|3)}
              className="w-full px-2 py-1.5 border border-gray-300 rounded-md focus:ring-blue-500 bg-white font-semibold text-sm disabled:bg-gray-100 disabled:text-gray-600"
            >
              <option value={1}>1 - Baixa</option>
              <option value={2}>2 - Média</option>
              <option value={3}>3 - Alta</option>
            </select>
          </div>
        </div>

        <div>
            <label className="block text-sm font-bold text-gray-700 mb-1 flex items-center gap-2">
                <FileText size={14} /> Observações Qualitativas
            </label>
            <textarea
                value={notes}
                disabled={readOnly}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm min-h-[80px] disabled:bg-gray-50 disabled:text-gray-600"
                placeholder={readOnly ? "Nenhuma observação." : "Insira detalhes sobre soft skills, projetos recentes, gaps de desenvolvimento ou justificativa da classificação..."}
            />
        </div>

        {!readOnly && (
        <button
          type="submit"
          className={`w-full text-white py-3.5 rounded-xl font-bold hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg mt-4 text-base flex items-center justify-center gap-2 ${isEditing ? 'bg-amber-600 hover:bg-amber-700 shadow-amber-900/20' : 'bg-slate-900 hover:bg-slate-800 shadow-slate-900/20'}`}
        >
          {isEditing ? <Save size={18} /> : <Plus size={18} />}
          {isEditing ? 'Salvar Alterações' : 'Adicionar ao Nine Box'}
        </button>
        )}
      </form>
    </div>
  );
};

export default EmployeeForm;