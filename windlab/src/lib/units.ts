/**
 * Unit conversion utilities.
 *
 * Authoritative unit for all engineering data is millimetres (mm).
 * Three.js uses metres internally, so conversions are required when
 * authoring geometry or positioning objects in the 3D scene.
 */

const MM_PER_METER = 1000;

/** Convert millimetres to metres (Three.js unit). */
export function mmToMeters(mm: number): number {
  return mm / MM_PER_METER;
}

/** Convert metres to millimetres (authoritative engineering unit). */
export function metersToMm(m: number): number {
  return m * MM_PER_METER;
}

/** Convert a Dimension value (mm) to metres for Three.js. */
export function dimensionToMeters(dim: { value: number; unit: 'mm' }): number {
  return mmToMeters(dim.value);
}

export { MM_PER_METER };
