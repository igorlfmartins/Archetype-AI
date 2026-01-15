import { create } from 'zustand';
import { AppState } from '../types';

export const useStore = create<AppState>((set) => ({
  brandName: '',
  context: '',
  workflowPhase: 'idle',
  progress: 0,
  statusMessage: '',
  brandDNA: null,

  setBrandName: (name) => set({ brandName: name }),
  setContext: (context) => set({ context }),
  setWorkflowPhase: (phase) => set({ workflowPhase: phase }),
  setProgress: (progress) => set({ progress }),
  setStatusMessage: (message) => set({ statusMessage: message }),
  setBrandDNA: (dna) => set({ brandDNA: dna }),
  reset: () => set({
    brandName: '',
    context: '',
    workflowPhase: 'idle',
    progress: 0,
    statusMessage: '',
    brandDNA: null
  }),
}));
