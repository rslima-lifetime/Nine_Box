import React, { useState, useEffect } from 'react';
import { Employee, GridDensity, MatrixState } from './types';
import NineBoxGrid from './components/NineBoxGrid';
import EmployeeForm from './components/EmployeeForm';
import Header from './components/Header';
import LegendModal from './components/LegendModal';
import AnalyticsModal from './components/AnalyticsModal';
import SavedMatricesModal from './components/SavedMatricesModal';
import html2canvas from 'html2canvas';

const INITIAL_EMPLOYEES: Employee[] = [];
// Change key to avoid conflicts or use a new logic for list
const STORAGE_KEY = 'ninebox_saved_matrices'; 

export default function App() {
  const [employees, setEmployees] = useState<Employee[]>(INITIAL_EMPLOYEES);
  const [matrixName, setMatrixName] = useState("Minha Matriz Nine Box");
  const [currentId, setCurrentId] = useState<string | null>(null); // Track ID of currently loaded matrix
  const [density, setDensity] = useState<GridDensity>('detailed');
  const [showRoleAndDept, setShowRoleAndDept] = useState(true); // New visibility state
  
  // UI State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLegendOpen, setIsLegendOpen] = useState(false);
  const [isAnalyticsOpen, setIsAnalyticsOpen] = useState(false);
  const [isLoadModalOpen, setIsLoadModalOpen] = useState(false);
  const [modalInitialCoords, setModalInitialCoords] = useState<{x: 1|2|3, y: 1|2|3} | null>(null);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  
  // Storage State for Modal
  const [savedMatrices, setSavedMatrices] = useState<MatrixState[]>([]);

  // App Mode
  const [readOnly, setReadOnly] = useState(false);

  // Load from URL on Startup
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const dataParam = params.get('data');
    if (dataParam) {
      try {
        const jsonStr = decodeURIComponent(atob(dataParam));
        const data = JSON.parse(jsonStr);
        if (data.employees) {
           setEmployees(data.employees);
           setMatrixName(data.matrixName || "Matriz Compartilhada");
           setReadOnly(true);
           setCurrentId(null); // Shared views don't have a local ID initially
        }
      } catch (e) {
        console.error("Failed to parse shared URL", e);
        alert("O link de compartilhamento parece inválido ou corrompido.");
      }
    }
  }, []);

  // --- Persistence Logic ---

  // Helper to get all saved data safely
  const getStoredData = (): MatrixState[] => {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) return [];
      
      try {
          const parsed = JSON.parse(stored);
          // Migration logic: if it's the old object format (not array), wrap it
          if (!Array.isArray(parsed)) {
              if (parsed.employees) {
                  // It's a single valid matrix from old version
                  return [{ ...parsed, id: Date.now().toString() }];
              }
              return [];
          }
          return parsed;
      } catch (e) {
          console.error("Storage corrupted", e);
          return [];
      }
  };

  const handleSaveLocal = () => {
    const list = getStoredData();
    const now = new Date().toISOString();
    
    let newList = [...list];
    let newId = currentId;

    if (currentId) {
        // Update existing
        const index = newList.findIndex(m => m.id === currentId);
        if (index >= 0) {
            newList[index] = {
                id: currentId,
                matrixName,
                employees,
                lastModified: now
            };
        } else {
            // ID not found (maybe deleted?), treat as new
            newId = Date.now().toString();
            newList.push({
                id: newId,
                matrixName,
                employees,
                lastModified: now
            });
        }
    } else {
        // Create new
        newId = Date.now().toString();
        newList.push({
            id: newId,
            matrixName,
            employees,
            lastModified: now
        });
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(newList));
    setCurrentId(newId); // Ensure we are now editing the saved ID
    alert("Matriz salva com sucesso!");
  };

  const handleSaveAs = () => {
      const newName = prompt("Salvar cópia como:", `${matrixName} (Cópia)`);
      if (newName === null) return; // Cancelled
      
      const list = getStoredData();
      const now = new Date().toISOString();
      const newId = Date.now().toString();
      
      const newList = [
          ...list,
          {
              id: newId,
              matrixName: newName || "Matriz Sem Nome",
              employees: [...employees],
              lastModified: now
          }
      ];

      localStorage.setItem(STORAGE_KEY, JSON.stringify(newList));
      setCurrentId(newId);
      setMatrixName(newName || "Matriz Sem Nome");
      alert("Cópia salva com sucesso!");
  };

  const handleOpenLoadModal = () => {
      const list = getStoredData();
      // Sort by date desc
      list.sort((a, b) => new Date(b.lastModified).getTime() - new Date(a.lastModified).getTime());
      setSavedMatrices(list);
      setIsLoadModalOpen(true);
  };

  const handleLoadMatrix = (matrix: MatrixState) => {
      setMatrixName(matrix.matrixName);
      setEmployees(matrix.employees);
      setCurrentId(matrix.id);
      setReadOnly(false);
      setIsLoadModalOpen(false);
  };

  const handleDeleteMatrix = (id: string) => {
      const list = getStoredData();
      const newList = list.filter(m => m.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newList));
      setSavedMatrices(newList);
      
      if (currentId === id) {
          setCurrentId(null); // We just deleted the current one
      }
  };

  const handleExportJSON = () => {
     const state: MatrixState = {
        id: currentId || Date.now().toString(),
        matrixName,
        employees,
        lastModified: new Date().toISOString()
     };
     const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
     const url = URL.createObjectURL(blob);
     const link = document.createElement('a');
     link.href = url;
     link.download = `${matrixName.replace(/[^a-z0-9]/gi, '_').toLowerCase() || 'ninebox'}.json`;
     link.click();
  };

  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (event) => {
        try {
            const json = JSON.parse(event.target?.result as string);
            if (json.employees) {
                setMatrixName(json.matrixName || "Matriz Importada");
                setEmployees(json.employees);
                // When importing, we treat it as a new "unsaved" session unless we want to preserve the imported ID.
                // It's safer to treat as new to avoid ID collisions unless logic is complex.
                setCurrentId(null); 
                setReadOnly(false);
            } else {
                alert("Formato de arquivo inválido.");
            }
        } catch(err) {
            alert("Erro ao ler arquivo JSON.");
        }
    };
    reader.readAsText(file);
    // Reset input
    e.target.value = '';
  };

  const handleShareLink = () => {
      // Create a payload
      const payload = {
         matrixName,
         employees
      };
      // Encode
      const str = JSON.stringify(payload);
      const encoded = btoa(encodeURIComponent(str));
      const url = `${window.location.origin}${window.location.pathname}?data=${encoded}`;
      
      navigator.clipboard.writeText(url).then(() => {
         alert("Link de visualização copiado para a área de transferência!");
      });
  };

  const handleCopyImage = async () => {
    // Select the main App Container to capture everything visible (Header + Grid)
    // We will tell html2canvas to ignore the .no-export class
    const element = document.getElementById('app-container');
    if (!element) return;

    try {
        const canvas = await html2canvas(element, {
            useCORS: true, // Needed for external avatars
            scale: 2, // Better resolution
            backgroundColor: '#f1f5f9', // Match slate-100 bg
            ignoreElements: (node) => {
                // Ignore elements with 'no-export' class (Buttons in Header)
                // Also ignore modals if they happen to be open/rendered in DOM
                return node.classList.contains('no-export') || 
                       (node.getAttribute('role') === 'dialog');
            }
        });

        canvas.toBlob(blob => {
            if (blob) {
                navigator.clipboard.write([
                    new ClipboardItem({ 'image/png': blob })
                ]).then(() => {
                    alert("Imagem copiada para a área de transferência! (Botões ocultos)");
                }).catch(err => {
                    console.error("Clipboard write failed", err);
                    alert("Erro ao copiar para a área de transferência.");
                });
            }
        });
    } catch (e) {
        console.error("Snapshot failed", e);
        alert("Erro ao gerar imagem.");
    }
  };

  const handleExitReadOnly = () => {
      if (confirm("Deseja criar uma nova matriz vazia?")) {
          setEmployees([]);
          setMatrixName("Nova Matriz");
          setReadOnly(false);
          setCurrentId(null);
          // Clear URL
          window.history.pushState({}, document.title, window.location.pathname);
      }
  };

  const handleNewMatrix = () => {
      if (employees.length > 0) {
          if (!confirm("Isso limpará a matriz atual. Certifique-se de ter salvo antes. Continuar?")) return;
      }
      setEmployees([]);
      setMatrixName("Nova Matriz");
      setCurrentId(null);
      setReadOnly(false);
      window.history.pushState({}, document.title, window.location.pathname);
  };

  // --- CRUD Logic ---

  const handleSaveEmployee = (data: Omit<Employee, 'id'>) => {
    if (editingEmployee) {
        // Edit mode
        setEmployees(employees.map(e => 
            e.id === editingEmployee.id ? { ...data, id: e.id } : e
        ));
        setEditingEmployee(null);
    } else {
        // Add mode
        const employee: Employee = {
            ...data,
            id: Math.random().toString(36).substr(2, 9),
        };
        setEmployees([...employees, employee]);
    }
    setIsModalOpen(false);
  };

  const handleDeleteEmployee = (id: string) => {
    if (readOnly) return;
    setEmployees(employees.filter(e => e.id !== id));
  };

  const handleDuplicateEmployee = (id: string) => {
    if (readOnly) return;
    const employeeToDuplicate = employees.find(e => e.id === id);
    if (employeeToDuplicate) {
      const newEmployee: Employee = {
        ...employeeToDuplicate,
        id: Math.random().toString(36).substr(2, 9),
        name: `${employeeToDuplicate.name} (Cópia)`,
      };
      setEmployees([...employees, newEmployee]);
    }
  };

  const handleMoveEmployee = (id: string, newX: 1|2|3, newY: 1|2|3) => {
    if (readOnly) return;
    setEmployees(employees.map(e => 
        e.id === id ? { ...e, readiness: newX, potential: newY } : e
    ));
  };

  const handleOpenAddModal = (x?: 1|2|3, y?: 1|2|3) => {
    if (readOnly) return;
    setEditingEmployee(null); // Clear editing state
    if (x && y) {
        setModalInitialCoords({ x, y });
    } else {
        setModalInitialCoords(null);
    }
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (employee: Employee) => {
      setEditingEmployee(employee);
      setModalInitialCoords(null);
      setIsModalOpen(true);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div id="app-container" className="h-screen w-screen bg-slate-100 flex flex-col font-sans overflow-hidden">
      
      <Header 
        density={density}
        setDensity={setDensity}
        showRoleAndDept={showRoleAndDept}
        setShowRoleAndDept={setShowRoleAndDept}
        onOpenLegend={() => setIsLegendOpen(true)}
        onOpenAnalytics={() => setIsAnalyticsOpen(true)}
        employeeCount={employees.length}
        onPrint={handlePrint}
        onAddEmployee={() => handleOpenAddModal()}
        matrixName={matrixName}
        setMatrixName={setMatrixName}
        onSaveLocal={handleSaveLocal}
        onSaveAs={handleSaveAs}
        onLoadLocal={handleOpenLoadModal}
        onExportJSON={handleExportJSON}
        onImportJSON={handleImportJSON}
        onShare={handleShareLink}
        onCopyImage={handleCopyImage}
        readOnly={readOnly}
        onExitReadOnly={readOnly ? handleExitReadOnly : handleNewMatrix}
      />

      {/* Main Presentation Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Grid Stage (Full Width) */}
        <main className="flex-1 bg-slate-100/50 p-2 flex items-center justify-center relative overflow-hidden">
           {/* Background Pattern */}
           <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
                style={{backgroundImage: 'radial-gradient(#4b5563 1px, transparent 1px)', backgroundSize: '24px 24px'}}>
           </div>

           {/* The Grid Component */}
           <div className="w-full h-full max-h-full shadow-xl rounded-lg bg-white">
             <NineBoxGrid 
                employees={employees} 
                density={density}
                showRoleAndDept={showRoleAndDept}
                onDelete={handleDeleteEmployee} 
                onDuplicate={handleDuplicateEmployee}
                onMove={handleMoveEmployee}
                onQuickAdd={handleOpenAddModal}
                onEdit={handleOpenEditModal}
                readOnly={readOnly}
             />
           </div>
        </main>
      </div>

      <LegendModal 
        isOpen={isLegendOpen} 
        onClose={() => setIsLegendOpen(false)} 
      />
      
      <AnalyticsModal
        isOpen={isAnalyticsOpen}
        onClose={() => setIsAnalyticsOpen(false)}
        employees={employees}
      />

      <SavedMatricesModal
        isOpen={isLoadModalOpen}
        onClose={() => setIsLoadModalOpen(false)}
        savedMatrices={savedMatrices}
        onLoad={handleLoadMatrix}
        onDelete={handleDeleteMatrix}
        onImport={handleImportJSON}
      />

      {/* Modal Overlay (Form) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200" role="dialog">
          <EmployeeForm 
            onSave={handleSaveEmployee} 
            onClose={() => setIsModalOpen(false)} 
            initialCoords={modalInitialCoords}
            initialData={editingEmployee}
            readOnly={readOnly}
          />
        </div>
      )}
    </div>
  );
}