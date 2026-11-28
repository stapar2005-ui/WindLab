import type { Component, VerificationStatus } from '@/types/turbine';

const PROVISIONAL: VerificationStatus = 'provisional';

/**
 * Authoritative turbine component database.
 *
 * This is the single source of truth for all component records. Every
 * consumer (3D viewer, BOM, technical drawings, electrical schematic,
 * inspection panel, specifications table) reads from here. Dimensions
 * are stored in millimetres (mm) as the authoritative unit.
 *
 * IMPORTANT: Only currently established information is recorded.
 * Missing measurements, materials, electrical ratings, prices, and mass
 * are marked 'TBD'. The 500 mm overall height and 280 mm rotor diameter
 * are provisional design targets, NOT validated manufacturing specs.
 */

export const TURBINE_COMPONENTS: Record<string, Component> = {
  /** Root assembly – the complete wind turbine system. */
  'turbine-assembly': {
    id: 'turbine-assembly',
    parentId: null,
    name: 'HAWT Wind Turbine Assembly',
    category: 'assembly',
    dimensions: {
      overallHeight: {
        value: 500,
        unit: 'mm',
        status: PROVISIONAL,
        notes: 'Provisional design target, not a validated manufacturing specification',
      },
      rotorDiameter: {
        value: 280,
        unit: 'mm',
        status: PROVISIONAL,
        notes: 'Provisional design target, not a validated manufacturing specification',
      },
    },
    material: 'TBD',
    quantity: 1,
    function: 'Complete small horizontal-axis wind turbine system',
    specifications: {
      bladeCount: 3,
      turbineType: 'horizontal-axis',
      mountingConcept: 'fixed rooftop',
      generatorConcept:
        'small brushed permanent-magnet DC motor (exact model TBD)',
      operatingModes: 'direct LED and battery-assisted',
    },
    connections: ['tower', 'nacelle', 'foundation', 'battery', 'led'],
  },

  /** Tower – supports nacelle and rotor assembly. */
  tower: {
    id: 'tower',
    parentId: 'turbine-assembly',
    name: 'Tower',
    category: 'structural',
    dimensions: {},
    material: 'TBD',
    quantity: 1,
    function: 'Supports nacelle and rotor assembly at height',
    specifications: {},
    connections: ['turbine-assembly', 'nacelle', 'foundation'],
  },

  /** Nacelle – houses generator and drivetrain. */
  nacelle: {
    id: 'nacelle',
    parentId: 'turbine-assembly',
    name: 'Nacelle',
    category: 'structural',
    dimensions: {},
    material: 'TBD',
    quantity: 1,
    function: 'Houses generator and drivetrain components',
    specifications: {},
    connections: ['tower', 'rotor', 'generator'],
  },

  /** Generator – converts mechanical rotation to electrical power. */
  generator: {
    id: 'generator',
    parentId: 'nacelle',
    name: 'Generator',
    category: 'electrical',
    dimensions: {},
    material: 'TBD',
    quantity: 1,
    function: 'Converts mechanical rotation to electrical power',
    specifications: {
      type: 'small brushed permanent-magnet DC motor (preferred concept)',
      exactModel: 'TBD',
    },
    connections: ['nacelle', 'battery', 'led'],
  },

  /** Rotor assembly – three-blade rotor capturing wind energy. */
  rotor: {
    id: 'rotor',
    parentId: 'nacelle',
    name: 'Rotor Assembly',
    category: 'rotor',
    dimensions: {
      diameter: {
        value: 280,
        unit: 'mm',
        status: PROVISIONAL,
        notes: 'Matches assembly rotorDiameter (provisional)',
      },
    },
    material: 'TBD',
    quantity: 1,
    function: 'Three-blade rotor assembly capturing wind energy',
    specifications: { bladeCount: 3 },
    connections: ['nacelle', 'hub', 'blade-1', 'blade-2', 'blade-3'],
  },

  /** Hub – connects blades to rotor shaft. */
  hub: {
    id: 'hub',
    parentId: 'rotor',
    name: 'Hub',
    category: 'rotor',
    dimensions: {},
    material: 'TBD',
    quantity: 1,
    function: 'Connects blades to rotor shaft',
    specifications: {},
    connections: ['rotor', 'blade-1', 'blade-2', 'blade-3'],
  },

  /** Blade 1 – aerodynamic blade capturing wind energy. */
  'blade-1': {
    id: 'blade-1',
    parentId: 'hub',
    name: 'Blade 1',
    category: 'blade',
    dimensions: {},
    material: 'TBD',
    quantity: 1,
    function: 'Aerodynamic blade capturing wind energy',
    specifications: {},
    connections: ['hub', 'rotor'],
  },

  /** Blade 2 – aerodynamic blade capturing wind energy. */
  'blade-2': {
    id: 'blade-2',
    parentId: 'hub',
    name: 'Blade 2',
    category: 'blade',
    dimensions: {},
    material: 'TBD',
    quantity: 1,
    function: 'Aerodynamic blade capturing wind energy',
    specifications: {},
    connections: ['hub', 'rotor'],
  },

  /** Blade 3 – aerodynamic blade capturing wind energy. */
  'blade-3': {
    id: 'blade-3',
    parentId: 'hub',
    name: 'Blade 3',
    category: 'blade',
    dimensions: {},
    material: 'TBD',
    quantity: 1,
    function: 'Aerodynamic blade capturing wind energy',
    specifications: {},
    connections: ['hub', 'rotor'],
  },

  /** Foundation / rooftop mounting. */
  foundation: {
    id: 'foundation',
    parentId: 'turbine-assembly',
    name: 'Foundation / Rooftop Mounting',
    category: 'structural',
    dimensions: {},
    material: 'TBD',
    quantity: 1,
    function: 'Fixed rooftop mounting for the turbine',
    specifications: { mountingConcept: 'fixed rooftop' },
    connections: ['tower', 'turbine-assembly'],
  },

  /** Battery – energy storage for battery-assisted operating mode. */
  battery: {
    id: 'battery',
    parentId: 'turbine-assembly',
    name: 'Battery',
    category: 'electrical',
    dimensions: {},
    material: 'TBD',
    quantity: 1,
    function: 'Energy storage for battery-assisted operating mode',
    specifications: {
      type: 'LiFePO4',
      nominalVoltage: '3.2V',
      charger: 'TBD',
      protectionSystem: 'TBD',
    },
    connections: ['generator', 'led'],
  },

  /** LED load – direct LED operating mode load. */
  led: {
    id: 'led',
    parentId: 'turbine-assembly',
    name: 'LED Load',
    category: 'electrical',
    dimensions: {},
    material: 'TBD',
    quantity: 1,
    function: 'Direct LED operating mode load',
    specifications: {},
    connections: ['generator', 'battery'],
  },
};

export const TURBINE_ROOT_ID = 'turbine-assembly';

export const TURBINE_DATABASE = {
  components: TURBINE_COMPONENTS,
  rootId: TURBINE_ROOT_ID,
};
