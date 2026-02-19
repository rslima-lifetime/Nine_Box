
import React, { useState } from 'react';
import { X, UserPlus, AlertCircle, Check } from 'lucide-react';
import { Employee } from '../types';

interface BulkImportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImport: (employees: Omit<Employee, 'id'>[]) => void;
}

const BulkImportModal: React.FC<BulkImportModalProps> = ({ isOpen, onClose, onImport }) => {
  const [text, setText] = useState('');
  const [preview, setPreview] = useState<Omit<Employee, 'id'>[]>([]);

  if (!isOpen) return null;

  const handleParse = () => {
    const lines = text.split('\n').filter(line => line.trim() !== '');
    const newEmployees = lines.map(line => {
      // Tenta separar por vírgula ou tabulação: Nome, Cargo, Departamento
      const parts = line.split(/[,\t]/);
      return {
        name: parts[0]?.trim() || 'Sem Nome',
        role: parts[1]?.trim() || 'Colaborador',
        department: parts[2]?.trim() || '',
        readiness: 2 as 1|2|3, // Padrão Médio
        potential: 2 as 1|2|3, // Padrão Médio
        notes: 'Importado em massa',
        imageUrl: ''
      };
    });
    setPreview(newEmployees);
  };

  const handleConfirm = () => {
    if (preview.length > 0) {
      onImport(preview);
      setText('');
      setPreview([]);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 max-w-2xl w-full flex flex-col max-h-[90vh] overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
              <UserPlus size={24} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-800">Importação Prática</h2>
              <p className="text-xs text-gray-500">Cole uma lista de nomes para preencher rápido</p>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={24} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-4">
          <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 text-sm text-blue-800 flex gap-3">
            <AlertCircle size={18} className="shrink-0" />
            <p>Dica: Você pode colar direto do Excel. Formato sugerido: <strong>Nome, Cargo, Departamento</strong> (uma pessoa por linha).</p>
          </div>

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Ana Silva, Gerente, Marketing&#10;João Pereira, Analista, TI"
            className="w-full h-40 p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 font-mono text-sm"
          />

          <button 
            onClick={handleParse}
            disabled={!text.trim()}
            className="w-full py-2 bg-slate-100 text-slate-700 font-bold rounded-lg hover:bg-slate-200 disabled:opacity-50"
          >
            Visualizar Lista ({text.split('\n').filter(l => l.trim()).length})
          </button>

          {preview.length > 0 && (
            <div className="border border-gray-100 rounded-xl overflow-hidden">
              <table className="w-full text-xs">
                <thead className="bg-gray-50 text-gray-500 uppercase">
                  <tr>
                    <th className="px-3 py-2 text-left">Nome</th>
                    <th className="px-3 py-2 text-left">Cargo</th>
                    <th className="px-3 py-2 text-left">Área</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {preview.map((emp, i) => (
                    <tr key={i}>
                      <td className="px-3 py-2 font-bold">{emp.name}</td>
                      <td className="px-3 py-2 text-gray-600">{emp.role}</td>
                      <td className="px-3 py-2 text-gray-400">{emp.department}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 text-gray-600 font-bold">Cancelar</button>
          <button 
            onClick={handleConfirm}
            disabled={preview.length === 0}
            className="px-6 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 shadow-lg shadow-blue-200 flex items-center gap-2 disabled:opacity-50"
          >
            <Check size={18} />
            Confirmar Importação
          </button>
        </div>
      </div>
    </div>
  );
};

export default BulkImportModal;
