export const STEPS = [
  { id: '01', name: 'Profile' },
  { id: '02', name: 'Personal information' },
  { id: '03', name: 'Address' },
] as const;

export type StepStatus = 'complete' | 'current' | 'upcoming';

export function getStepStatus(index: number, currentStep: number): StepStatus {
  if (index < currentStep) return 'complete';
  if (index === currentStep) return 'current';
  return 'upcoming';
}
