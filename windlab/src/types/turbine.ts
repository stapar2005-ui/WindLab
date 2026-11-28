export type VerificationStatus = 'verified' | 'calculated' | 'provisional' | 'TBD';

export interface Dimension {
  /** Authoritative unit is millimetres (mm). */
  value: number;
  unit: 'mm';
  status: VerificationStatus;
  source?: string;
  notes?: string;
}

export interface CostInfo {
  amount: number | null;
  currency: string;
  status: VerificationStatus;
  source?: string;
}

export interface MassInfo {
  value: number | null;
  unit: 'g' | 'kg';
  status: VerificationStatus;
  source?: string;
}

export interface Component {
  /** Stable, unique identifier used across BOM, drawings, schematic, and 3D viewer. */
  id: string;
  /** Parent component id, or null for the root assembly. */
  parentId: string | null;
  name: string;
  category: string;
  /** Dimensions keyed by dimension name (e.g. 'overallHeight', 'rotorDiameter'). Authoritative unit: mm. */
  dimensions: Record<string, Dimension>;
  material: string;
  quantity: number;
  function: string;
  specifications: Record<string, string | number | null>;
  /** Array of component ids this component connects to (mechanical or electrical). */
  connections: string[];
  cost?: CostInfo;
  mass?: MassInfo;
}

export interface TurbineDatabase {
  components: Record<string, Component>;
  rootId: string;
}

export interface BomRow {
  componentId: string;
  referenceDesignator?: string;
  quantity: number;
  notes?: string;
}

export interface BomEntry extends BomRow {
  component: Component | null;
  error?: string;
}

export interface ElectricalNode {
  id: string;
  name: string;
  type: 'source' | 'load' | 'storage' | 'connector' | 'protection' | 'controller';
  componentId: string | null;
  connections: string[];
  specifications: Record<string, string | number | null>;
  /** Explanatory text for student engineering presentation. */
  explanation?: string;
  /** Why this component is needed in the circuit. */
  purpose?: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}
