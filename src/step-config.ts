import type { ProgressStep } from './components/progress-steps';
import type { FieldName } from './form-values';

type StepConfig = ProgressStep & {
  // Fields validated before the user can leave this step.
  fields: readonly FieldName[];
};

export const STEPS = [
  { id: '01', name: 'Profile', fields: ['username', 'about'] },
  {
    id: '02',
    name: 'Personal information',
    fields: ['first-name', 'last-name', 'email'],
  },
  {
    id: '03',
    name: 'Address',
    fields: ['country', 'street-address', 'city', 'region', 'postal-code'],
  },
] as const satisfies readonly StepConfig[];
