import type { Component, BomRow, BomEntry } from '@/types/turbine';

/**
 * Bill of materials.
 *
 * Each row references a component id from the authoritative turbine
 * database (TURBINE_COMPONENTS). No component data is duplicated here
 * — the full record is obtained by looking up componentId.
 */
export const BOM: BomRow[] = [
  { componentId: 'tower', quantity: 1 },
  { componentId: 'nacelle', quantity: 1 },
  { componentId: 'generator', quantity: 1 },
  { componentId: 'rotor', quantity: 1 },
  { componentId: 'hub', quantity: 1 },
  { componentId: 'blade-1', quantity: 1 },
  { componentId: 'blade-2', quantity: 1 },
  { componentId: 'blade-3', quantity: 1 },
  { componentId: 'foundation', quantity: 1 },
  { componentId: 'battery', quantity: 1 },
  { componentId: 'led', quantity: 1 },
];

/**
 * Enrich BOM rows by joining with the authoritative component records.
 * Missing components return an error entry instead of failing.
 */
export function getBomWithComponents(
  bom: BomRow[],
  components: Record<string, Component>
): BomEntry[] {
  return bom.map((row) => {
    const component = components[row.componentId];
    if (!component) {
      return {
        ...row,
        component: null,
        error: `Component "${row.componentId}" not found in turbine database`,
      };
    }
    return { ...row, component };
  });
}

/** Total line-item count in the BOM (number of distinct components). */
export function bomLineItemCount(bom: BomRow[]): number {
  return bom.length;
}

/** Total quantity across all BOM line items. */
export function bomTotalQuantity(bom: BomRow[]): number {
  return bom.reduce((sum, row) => sum + row.quantity, 0);
}
