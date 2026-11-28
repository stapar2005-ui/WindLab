import type { ElectricalNode } from '@/types/turbine';

/**
 * Electrical schematic node definitions.
 *
 * Nodes are linked to turbine component ids (componentId) so that
 * selecting a component in the 3D viewer can highlight the corresponding
 * schematic node, and vice versa. No electrical ratings, wire gauges,
 * or protection values are invented — TBD is used where unknown.
 *
 * Components without a Phase 1 componentId are marked as conceptual/TBD
 * and are clearly identified as such.
 */

export const ELECTRICAL_NODES: ElectricalNode[] = [
  // === MODE A: Direct LED ===
  {
    id: 'node-generator',
    name: 'PMDC Generator',
    type: 'source',
    componentId: 'generator',
    connections: ['node-fuse', 'node-charge-controller'],
    specifications: {
      type: 'small brushed permanent-magnet DC motor (preferred concept)',
      exactModel: 'TBD',
      voltageConstant: 'TBD',
      ratedPower: 'TBD',
      ratedCurrent: 'TBD',
    },
    explanation:
      'Converts mechanical rotation from the turbine rotor into DC electrical power.',
    purpose: 'Electrical source for the system.',
  },
  {
    id: 'node-fuse',
    name: 'Input Fuse / Protection',
    type: 'protection',
    componentId: null,
    connections: ['node-gen-protection', 'node-led-driver'],
    specifications: {
      fuseRating: 'TBD',
      type: 'TBD',
    },
    explanation:
      'Protects the downstream circuit from overcurrent conditions.',
    purpose: 'Overcurrent protection at the generator output.',
  },
  {
    id: 'node-gen-protection',
    name: 'Reverse-Polarity & Transient Protection',
    type: 'protection',
    componentId: null,
    connections: ['node-led-driver'],
    specifications: {
      protectionType: 'TBD',
      clampingVoltage: 'TBD',
    },
    explanation:
      'Protects against reverse polarity and voltage transients from the generator.',
    purpose: 'Protects sensitive electronics from generator transients.',
  },
  {
    id: 'node-voltage-regulator',
    name: 'Voltage Regulation',
    type: 'controller',
    componentId: null,
    connections: ['node-led-driver'],
    specifications: {
      outputVoltage: 'TBD',
      regulatorType: 'TBD',
    },
    explanation:
      'Regulates the variable generator output to a stable level for the LED driver.',
    purpose: 'Provides stable voltage to the LED driver.',
  },
  {
    id: 'node-led-driver',
    name: 'Constant-Current LED Driver',
    type: 'controller',
    componentId: null,
    connections: ['node-led'],
    specifications: {
      outputCurrent: 'TBD',
      driverType: 'TBD',
    },
    explanation:
      'Drives the LED module at a constant current regardless of input variation.',
    purpose: 'Provides stable current to the LED load.',
  },
  {
    id: 'node-led',
    name: 'LED Module',
    type: 'load',
    componentId: 'led',
    connections: [],
    specifications: {
      ledCurrent: 'TBD',
      ledPower: 'TBD',
      targetVoltage: '3V–5V',
    },
    explanation:
      'Direct LED operating mode load — demonstrates power output visually.',
    purpose: 'Demonstrates usable power output from the turbine.',
  },

  // === MODE B: Battery-Assisted LED ===
  {
    id: 'node-charge-controller',
    name: 'Wind-Compatible Charge Controller',
    type: 'controller',
    componentId: null,
    connections: ['node-battery', 'node-regulated-output'],
    specifications: {
      controllerModel: 'TBD',
      chargingVoltage: 'TBD',
      chargingCurrent: 'TBD',
    },
    explanation:
      'Manages charging of the LiFePO4 battery from the variable generator output. Not a solar charge controller — must be wind-compatible.',
    purpose: 'Controls battery charging from the turbine generator.',
  },
  {
    id: 'node-battery',
    name: 'Protected LiFePO4 Battery',
    type: 'storage',
    componentId: 'battery',
    connections: ['node-regulated-output', 'node-led-driver'],
    specifications: {
      nominalVoltage: '3.2V',
      chemistry: 'LiFePO4',
      capacity: 'TBD',
      charger: 'TBD',
      protectionSystem: 'TBD',
    },
    explanation:
      'Stores energy for battery-assisted operating mode. Must not be connected directly to the generator.',
    purpose: 'Energy storage for use when wind is insufficient.',
  },
  {
    id: 'node-regulated-output',
    name: 'Regulated Output',
    type: 'controller',
    componentId: null,
    connections: ['node-led-driver'],
    specifications: {
      outputVoltage: 'TBD',
      regulatorType: 'TBD',
    },
    explanation:
      'Provides regulated output from the battery/charge controller path to the LED driver.',
    purpose: 'Conditions battery power for the LED load.',
  },
  {
    id: 'node-dump-load',
    name: 'Excess-Energy / Dump Load',
    type: 'protection',
    componentId: null,
    connections: [],
    specifications: {
      dumpLoadType: 'TBD',
      activationVoltage: 'TBD',
    },
    explanation:
      'Dissipates excess energy when the battery is full and the turbine is still spinning.',
    purpose: 'Prevents overvoltage when battery is charged.',
  },
];

/**
 * Electrical connections for Mode A: Direct LED.
 * Conceptual flow: Generator → Fuse → Protection → Voltage Regulation → LED Driver → LED
 */
export const MODE_A_CONNECTIONS: Array<{ from: string; to: string }> = [
  { from: 'node-generator', to: 'node-fuse' },
  { from: 'node-fuse', to: 'node-gen-protection' },
  { from: 'node-gen-protection', to: 'node-voltage-regulator' },
  { from: 'node-voltage-regulator', to: 'node-led-driver' },
  { from: 'node-led-driver', to: 'node-led' },
];

/**
 * Electrical connections for Mode B: Battery-Assisted LED.
 * Conceptual flow: Generator → Input Protection → Charge Controller → Battery → Regulated Output → LED Driver → LED
 * Plus dump load branch from charge controller.
 */
export const MODE_B_CONNECTIONS: Array<{ from: string; to: string }> = [
  { from: 'node-generator', to: 'node-fuse' },
  { from: 'node-fuse', to: 'node-gen-protection' },
  { from: 'node-gen-protection', to: 'node-charge-controller' },
  { from: 'node-charge-controller', to: 'node-battery' },
  { from: 'node-charge-controller', to: 'node-dump-load' },
  { from: 'node-battery', to: 'node-regulated-output' },
  { from: 'node-regulated-output', to: 'node-led-driver' },
  { from: 'node-led-driver', to: 'node-led' },
];

/**
 * Protection explanations for student engineering presentation.
 */
export const PROTECTION_EXPLANATIONS = {
  inputProtection:
    'Input protection (fuse) limits fault current from the generator output, protecting downstream components from overcurrent conditions.',
  overvoltageTransient:
    'Wind generators produce variable voltage and transients. Reverse-polarity and transient protection clamps voltage spikes and prevents damage from reverse current.',
  windCompatibleCharging:
    'A solar charge controller is not automatically suitable for a wind turbine. Wind generators can produce high-voltage transients when the battery is disconnected or fully charged. The charge controller must be wind-compatible.',
  dumpLoad:
    'When the battery is full and the turbine continues to spin, excess energy must be dissipated. A dump load prevents overvoltage conditions.',
  batteryDisconnect:
    'The generator must never be connected directly to the LiFePO4 battery. A charge controller sits between them.',
  lifepo4Compatibility:
    'A generic Li-ion charger is not compatible with LiFePO4 chemistry. The charger/protection system must be specifically designed for LiFePO4.',
};

/**
 * Operating modes supported by the electrical system.
 */
export const ELECTRICAL_OPERATING_MODES = [
  { id: 'direct-led', label: 'Direct LED', description: 'Generator → LED (no battery)' },
  { id: 'battery-assisted', label: 'Battery-Assisted LED', description: 'Generator → Battery → LED' },
] as const;

export type ElectricalModeId = (typeof ELECTRICAL_OPERATING_MODES)[number]['id'];
