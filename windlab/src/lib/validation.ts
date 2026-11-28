import type {
  Component,
  VerificationStatus,
  ValidationResult,
} from '@/types/turbine';

const VALID_STATUSES: VerificationStatus[] = [
  'verified',
  'calculated',
  'provisional',
  'TBD',
];

/** Ensure every component id is unique and matches its record key. */
export function validateUniqueIds(
  components: Record<string, Component>
): ValidationResult {
  const errors: string[] = [];
  const idSet = new Set<string>();

  for (const [key, comp] of Object.entries(components)) {
    if (idSet.has(comp.id)) {
      errors.push(`Duplicate component id: "${comp.id}"`);
    }
    idSet.add(comp.id);

    if (comp.id !== key) {
      errors.push(
        `Component id mismatch: record key "${key}" but record id "${comp.id}"`
      );
    }
  }

  return { valid: errors.length === 0, errors, warnings: [] };
}

/** Ensure all dimension values are finite, non-negative, in mm, and have a valid status. */
export function validateDimensions(
  components: Record<string, Component>
): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  for (const [id, comp] of Object.entries(components)) {
    for (const [dimName, dim] of Object.entries(comp.dimensions)) {
      if (typeof dim.value !== 'number' || !Number.isFinite(dim.value)) {
        errors.push(
          `${id}.dimensions.${dimName}: value must be a finite number`
        );
      } else if (dim.value < 0) {
        errors.push(
          `${id}.dimensions.${dimName}: value must be non-negative (got ${dim.value})`
        );
      }

      if (dim.unit !== 'mm') {
        errors.push(
          `${id}.dimensions.${dimName}: unit must be 'mm' (got "${dim.unit}")`
        );
      }

      if (!VALID_STATUSES.includes(dim.status)) {
        errors.push(
          `${id}.dimensions.${dimName}: invalid status "${dim.status}"`
        );
      }

      if (dim.status === 'TBD') {
        warnings.push(
          `${id}.dimensions.${dimName}: status is TBD (dimension not established)`
        );
      }
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/** Ensure parentId and connections reference existing component ids. */
export function validateReferences(
  components: Record<string, Component>
): ValidationResult {
  const errors: string[] = [];
  const ids = new Set(Object.keys(components));

  for (const [id, comp] of Object.entries(components)) {
    if (comp.parentId !== null && !ids.has(comp.parentId)) {
      errors.push(
        `${id}: parentId "${comp.parentId}" references unknown component`
      );
    }

    for (const connId of comp.connections) {
      if (!ids.has(connId)) {
        errors.push(
          `${id}: connection "${connId}" references unknown component`
        );
      }
    }
  }

  return { valid: errors.length === 0, errors, warnings: [] };
}

/** Ensure the component hierarchy is a single rooted tree with no cycles or orphans. */
export function validateHierarchy(
  components: Record<string, Component>,
  rootId: string
): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!components[rootId]) {
    errors.push(`Root component "${rootId}" not found in component database`);
    return { valid: false, errors, warnings };
  }

  // Cycle detection via parent pointers (DFS with recursion stack).
  const visited = new Set<string>();
  const recStack = new Set<string>();

  function hasCycle(nodeId: string): boolean {
    visited.add(nodeId);
    recStack.add(nodeId);

    const comp = components[nodeId];
    if (comp.parentId && components[comp.parentId]) {
      if (recStack.has(comp.parentId)) {
        return true;
      }
      if (!visited.has(comp.parentId)) {
        if (hasCycle(comp.parentId)) {
          return true;
        }
      }
    }

    recStack.delete(nodeId);
    return false;
  }

  for (const id of Object.keys(components)) {
    if (!visited.has(id)) {
      if (hasCycle(id)) {
        errors.push(`Cycle detected in component hierarchy involving "${id}"`);
      }
    }
  }

  // Reachability from root.
  const reachable = new Set<string>();
  function markReachable(id: string): void {
    reachable.add(id);
    for (const [cid, ccomp] of Object.entries(components)) {
      if (ccomp.parentId === id && !reachable.has(cid)) {
        markReachable(cid);
      }
    }
  }
  markReachable(rootId);

  for (const id of Object.keys(components)) {
    if (!reachable.has(id)) {
      errors.push(
        `Component "${id}" is not reachable from root "${rootId}" (orphan)`
      );
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}

/** Run all validation checks and aggregate results. */
export function validateAll(
  components: Record<string, Component>,
  rootId: string
): ValidationResult {
  const idResult = validateUniqueIds(components);
  const dimResult = validateDimensions(components);
  const refResult = validateReferences(components);
  const hierResult = validateHierarchy(components, rootId);

  const errors = [
    ...idResult.errors,
    ...dimResult.errors,
    ...refResult.errors,
    ...hierResult.errors,
  ];
  const warnings = [...dimResult.warnings, ...hierResult.warnings];

  return { valid: errors.length === 0, errors, warnings };
}
