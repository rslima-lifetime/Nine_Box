
import React, { useState, useEffect } from 'react';
import { Employee, GridDensity, MatrixState } from './types';
import NineBoxGrid from './components/NineBoxGrid';
import EmployeeForm from './components/EmployeeForm';
import Header from './components/Header';
import LegendModal from './components/LegendModal';
import AnalyticsModal from './components/AnalyticsModal';
import SavedMatricesModal from './components/SavedMatricesModal';
import BulkImportModal from './components/BulkImportModal';
import html2canvas from 'html2canvas';

const STORAGE_KEY = 'ninebox_saved_matrices'; 

export default function App() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [matrixName, setMatrixName] = useState("Minha Matriz Nine Box");
  const [currentId, setCurrentId] = useState<string | null>(null);
  const [density, setDensity] = useState<GridDensity>('detailed');
  const [showRoleAndDept, setShowRoleAndDept] = useState(true);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLegendOpen, setIsLegendOpen] = useState(false);
  const [isAnalyticsOpen, setIsAnalyticsOpen] = useState(false);
  const [isLoadModalOpen, setIsLoadModalOpen] = useState(false);
  const [isBulkImportOpen, setIsBulkImportOpen] = useState(false);
  const [modalInitialCoords, setModalInitialCoords] = useState<{x: 1|2|3, y: 1|2|3} | null>(null);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [savedMatrices, setSavedMatrices] = useState<MatrixState[]>([]);
  const [readOnly, setReadOnly] = useState(false);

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
        }
      } catch (e) { console.error(e); }
    }
  }, []);

  const getStoredData = (): MatrixState[] => {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) return [];
      try { return JSON.parse(stored); } catch { return []; }
  };

  const handleSaveLocal = () => {
    const list = getStoredData();
    const now = new Date().toISOString();
    let newList = [...list];
    let newId = currentId || Date.now().toString();

    const existingIndex = newList.findIndex(m => m.id === currentId);
    const state: MatrixState = { id: newId, matrixName, employees, lastModified: now };

    if (existingIndex >= 0) newList[existingIndex] = state;
    else newList.push(state);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(newList));
    setCurrentId(newId);
    alert("Salvo localmente!");
  };

  const handleBulkImport = (newEmployeesData: Omit<Employee, 'id'>[]) => {
    const formatted = newEmployeesData.map(data => ({
      ...data,
      id: Math.random().toString(36).substr(2, 9)
    }));
    setEmployees([...employees, ...formatted]);
  };

  const handleSaveEmployee = (data: Omit<Employee, 'id'>) => {
    if (editingEmployee) {
        setEmployees(employees.map(e => e.id === editingEmployee.id ? { ...data, id: e.id } : e));
    } else {
        setEmployees([...employees, { ...data, id: Math.random().toString(36).substr(2, 9) }]);
    }
    setIsModalOpen(false);
    setEditingEmployee(null);
  };

  return (
    <div id="app-container" className="h-screen w-screen bg-slate-100 flex flex-col font-sans overflow-hidden">
      <Header 
        density={density} setDensity={setDensity}
        showRoleAndDept={showRoleAndDept} setShowRoleAndDept={setShowRoleAndDept}
        onOpenLegend={() => setIsLegendOpen(true)}
        onOpenAnalytics={() => setIsAnalyticsOpen(true)}
        onOpenBulkImport={() => setIsBulkImportOpen(true)}
        employeeCount={employees.length}
        onPrint={() => window.print()}
        onAddEmployee={() => { setEditingEmployee(null); setIsModalOpen(true); }}
        matrixName={matrixName} setMatrixName={setMatrixName}
        onSaveLocal={handleSaveLocal}
        onSaveAs={() => {}}
        onLoadLocal={() => { setSavedMatrices(getStoredData()); setIsLoadModalOpen(true); }}
        onExportJSON={() => {}}
        onImportJSON={() => {}}
        onShare={() => {}}
        onCopyImage={() => {}}
        readOnly={readOnly}
        onExitReadOnly={() => setEmployees([])}
      />

      <div className="flex-1 flex overflow-hidden">
        <main className="flex-1 p-2 flex items-center justify-center relative bg-slate-100/50">
           <div className="w-full h-full shadow-xl rounded-lg bg-white overflow-hidden">
             <NineBoxGrid 
                employees={employees} density={density} showRoleAndDept={showRoleAndDept}
                onDelete={(id) => setEmployees(employees.filter(e => e.id !== id))}
                onDuplicate={() => {}}
                onMove={(id, x, y) => setEmployees(employees.map(e => e.id === id ? {...e, readiness: x, potential: y} : e))}
                onQuickAdd={(x, y) => { setModalInitialCoords({x, y}); setEditingEmployee(null); setIsModalOpen(true); }}
                onEdit={(emp) => { setEditingEmployee(emp); setIsModalOpen(true); }}
                readOnly={readOnly}
             />
           </div>
        </main>
      </div>

      <LegendModal isOpen={isLegendOpen} onClose={() => setIsLegendOpen(false)} />
      <AnalyticsModal isOpen={isAnalyticsOpen} onClose={() => setIsAnalyticsOpen(false)} employees={employees} />
      <BulkImportModal isOpen={isBulkImportOpen} onClose={() => setIsBulkImportOpen(false)} onImport={handleBulkImport} />
      <SavedMatricesModal isOpen={isLoadModalOpen} onClose={() => setIsLoadModalOpen(false)} savedMatrices={savedMatrices} onLoad={(m) => { setEmployees(m.employees); setMatrixName(m.matrixName); setCurrentId(m.id); setIsLoadModalOpen(false); }} onDelete={() => {}} onImport={() => {}} />

      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <EmployeeForm onSave={handleSaveEmployee} onClose={() => setIsModalOpen(false)} initialCoords={modalInitialCoords} initialData={editingEmployee} readOnly={readOnly} />
        </div>
      )}
    </div>
  );
}
