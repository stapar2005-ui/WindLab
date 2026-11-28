/**
 * Data layer barrel export.
 *
 * Single source of truth for all engineering data. Consumers should
 * import from here rather than individual modules where practical.
 */

export { TURBINE_COMPONENTS, TURBINE_ROOT_ID, TURBINE_DATABASE } from './turbine';
export { BOM, getBomWithComponents, bomLineItemCount, bomTotalQuantity } from './bom';
export {
  ELECTRICAL_NODES,
  MODE_A_CONNECTIONS,
  MODE_B_CONNECTIONS,
  ELECTRICAL_OPERATING_MODES,
  PROTECTION_EXPLANATIONS,
} from './electrical';

export type { Component, BomRow, BomEntry, ElectricalNode } from '@/types/turbine';
