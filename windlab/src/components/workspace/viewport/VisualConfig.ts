/**
 * Visual-only rendering parameters for the conceptual 3D turbine model.
 *
 * These parameters are NOT part of the authoritative engineering database
 * (src/data/turbine.ts). They are separate, clearly named visual assumptions
 * used only to produce a coherent conceptual model where engineering
 * dimensions are TBD.
 *
 * NEVER display these as verified engineering measurements.
 * NEVER use them to generate authoritative BOM dimensions.
 */

import { mmToMeters } from "@/lib/units";

/**
 * Known provisional dimensions from the Phase 1 engineering database.
 * These come from src/data/turbine.ts and retain their provisional status.
 */
export const PROVISIONAL_DIMENSIONS = {
  /** Overall turbine height: 500 mm — provisional design target. */
  overallHeightMm: 500,
  /** Rotor diameter: 280 mm — provisional design target. */
  rotorDiameterMm: 280,
} as const;

/**
 * Visual-only assumptions for TBD engineering dimensions.
 * Values chosen only to produce a visually coherent conceptual model.
 * These are NOT engineering specifications.
 */
export const VISUAL_ASSUMPTIONS = {
  /** Tower height above mounting base (TBD — visual assumption only). mm. */
  towerHeightMm: 260,
  /** Blade length from hub center to tip (TBD — visual assumption only). mm.
   *  Chosen to fit within the 280 mm rotor diameter with hub clearance. */
  bladeLengthMm: 110,
  /** Blade chord width (TBD — visual assumption only). mm. */
  bladeChordMm: 18,
  /** Blade thickness (TBD — visual assumption only). mm. */
  bladeThicknessMm: 4,
  /** Hub diameter (TBD — visual assumption only). mm. */
  hubDiameterMm: 40,
  /** Hub height/thickness (TBD — visual assumption only). mm. */
  hubHeightMm: 20,
  /** Nacelle length (TBD — visual assumption only). mm. */
  nacelleLengthMm: 120,
  /** Nacelle width/height (TBD — visual assumption only). mm. */
  nacelleSizeMm: 55,
  /** Generator length (TBD — visual assumption only). mm. */
  generatorLengthMm: 60,
  /** Generator diameter (TBD — visual assumption only). mm. */
  generatorDiameterMm: 35,
  /** Mounting base width/depth (TBD — visual assumption only). mm. */
  baseSizeMm: 140,
  /** Mounting base height/thickness (TBD — visual assumption only). mm. */
  baseHeightMm: 25,
  /** Tower diameter (TBD — visual assumption only). mm. */
  towerDiameterMm: 30,
} as const;

/** Convert a visual assumption from mm to meters for Three.js. */
export function visualMmToMeters(mm: number): number {
  return mmToMeters(mm);
}

/** Convert provisional rotor diameter (mm) to meters. */
export function rotorRadiusMeters(): number {
  return mmToMeters(PROVISIONAL_DIMENSIONS.rotorDiameterMm / 2);
}

/** Convert provisional overall height (mm) to meters. */
export function overallHeightMeters(): number {
  return mmToMeters(PROVISIONAL_DIMENSIONS.overallHeightMm);
}
