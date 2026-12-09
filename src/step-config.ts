import type { ProgressStep } from './components/progress-steps';

export const STEPS = [
  { id: '01', name: 'Profile' },
  { id: '02', name: 'Personal information' },
  { id: '03', name: 'Address' },
] as const satisfies readonly ProgressStep[];
