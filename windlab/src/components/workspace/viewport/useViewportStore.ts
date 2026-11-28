import { create } from "zustand";

/**
 * Client-side viewport state for the 3D turbine scene.
 *
 * This store holds UI-only view state (visibility toggles, rotor animation,
 * exploded assembly, cutaway mode, component isolation, camera reset).
 * It does NOT contain engineering data — that remains in
 * src/data/turbine.ts (Phase 1 authoritative source).
 */

interface ViewportState {
  /** Set of component IDs currently hidden in the 3D view. */
  hiddenComponents: Set<string>;
  /** Rotor rotation speed in degrees per second. */
  rotorSpeed: number;
  /** Whether the rotor is currently rotating. */
  rotorRunning: boolean;
  /** Whether exploded assembly mode is active. */
  explodeMode: boolean;
  /** Explode amount from 0 (assembled) to 1 (fully exploded). */
  explodeAmount: number;
  /** Whether cutaway mode is active for the nacelle. */
  cutawayMode: boolean;
  /** Component ID currently isolated (others faded). null = none. */
  isolatedId: string | null;
  /** Whether a camera reset has been requested. */
  isCameraResetRequested: boolean;
}

interface ViewportActions {
  toggleVisibility: (componentId: string) => void;
  setRotorSpeed: (speed: number) => void;
  setRotorRunning: (running: boolean) => void;
  resetCamera: () => void;
  setCameraResetRequested: (requested: boolean) => void;
  toggleExplodeMode: () => void;
  setExplodeAmount: (amount: number) => void;
  toggleCutawayMode: () => void;
  isolateComponent: (componentId: string | null) => void;
  restoreAll: () => void;
  showAll: () => void;
}

type ViewportStore = ViewportState & ViewportActions;

export const useViewportStore = create<ViewportStore>((set) => ({
  hiddenComponents: new Set(),
  rotorSpeed: 15,
  rotorRunning: false,
  explodeMode: false,
  explodeAmount: 0,
  cutawayMode: false,
  isolatedId: null,
  isCameraResetRequested: false,

  toggleVisibility: (componentId) =>
    set((state) => {
      const next = new Set(state.hiddenComponents);
      if (next.has(componentId)) {
        next.delete(componentId);
      } else {
        next.add(componentId);
      }
      return { hiddenComponents: next };
    }),

  setRotorSpeed: (speed) => set({ rotorSpeed: speed }),

  setRotorRunning: (running) => set({ rotorRunning: running }),

  resetCamera: () => set({ isCameraResetRequested: true }),
  setCameraResetRequested: (requested) =>
    set({ isCameraResetRequested: requested }),

  toggleExplodeMode: () =>
    set((state) => ({ explodeMode: !state.explodeMode })),

  setExplodeAmount: (amount) => set({ explodeAmount: amount }),

  toggleCutawayMode: () =>
    set((state) => ({ cutawayMode: !state.cutawayMode })),

  isolateComponent: (componentId) => set({ isolatedId: componentId }),

  restoreAll: () =>
    set({
      hiddenComponents: new Set(),
      isolatedId: null,
      explodeMode: false,
      explodeAmount: 0,
      cutawayMode: false,
      isCameraResetRequested: false,
    }),

  showAll: () => set({ hiddenComponents: new Set() }),
}));
