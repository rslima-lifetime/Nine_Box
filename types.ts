
export interface Employee {
  id: string;
  name: string;
  role: string;
  department?: string; // New field for analysis
  imageUrl?: string;
  readiness: 1 | 2 | 3; // X-axis: 1 (Low), 2 (Medium), 3 (High)
  potential: 1 | 2 | 3; // Y-axis: 1 (Low), 2 (Medium), 3 (High)
  notes?: string; // Qualitative observations
}

export type GridDensity = 'compact' | 'normal' | 'detailed';

export interface MatrixState {
  id: string; // Unique identifier for storage
  matrixName: string;
  employees: Employee[];
  lastModified: string;
}

export interface BoxDefinition {
  x: 1 | 2 | 3;
  y: 1 | 2 | 3;
  title: string;
  colorClass: string;
  textColorClass: string;
}

export const BOX_DEFINITIONS: BoxDefinition[] = [
  // Top Row (High Potential)
  { x: 1, y: 3, title: "PROMISSOR", colorClass: "bg-emerald-300", textColorClass: "text-emerald-900" },
  { x: 2, y: 3, title: "ALTO POTENCIAL", colorClass: "bg-emerald-400", textColorClass: "text-emerald-950" },
  { x: 3, y: 3, title: "SUCESSOR", colorClass: "bg-emerald-500", textColorClass: "text-white" },

  // Middle Row (Medium Potential)
  { x: 1, y: 2, title: "EM DESENVOLVIMENTO", colorClass: "bg-amber-200", textColorClass: "text-amber-900" },
  { x: 2, y: 2, title: "CONSISTENTE", colorClass: "bg-emerald-100", textColorClass: "text-emerald-800" },
  { x: 3, y: 2, title: "EXEMPLAR", colorClass: "bg-emerald-200", textColorClass: "text-emerald-900" },

  // Bottom Row (Low Potential)
  { x: 1, y: 1, title: "DESENVOLVER", colorClass: "bg-red-400", textColorClass: "text-white" },
  { x: 2, y: 1, title: "ACOMPANHAR", colorClass: "bg-orange-300", textColorClass: "text-orange-900" },
  { x: 3, y: 1, title: "ESPECIALISTA", colorClass: "bg-amber-400", textColorClass: "text-amber-950" },
];