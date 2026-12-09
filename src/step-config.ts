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

// Build-time check: every schema field must belong to a step, otherwise its
// error could only appear on a step the user isn't looking at. Adding a field
// to the schema without listing it here makes `tsc` fail on this line.
type ListedField = (typeof STEPS)[number]['fields'][number];
type UnlistedField = Exclude<FieldName, ListedField>;
type AssertNever<T extends never> = T;
export type AllFieldsListed = AssertNever<UnlistedField>;
