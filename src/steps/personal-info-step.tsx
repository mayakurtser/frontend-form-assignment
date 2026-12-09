import { Field, Label } from '../components/fieldset';
import { Input } from '../components/input';

export function PersonalInfoStep() {
  return (
    <div className="grid max-w-2xl grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
      <div className="sm:col-span-3">
        <Field>
          <Label htmlFor="first-name">First name</Label>
          <Input
            id="first-name"
            name="first-name"
            type="text"
            autoComplete="given-name"
          />
        </Field>
      </div>
      <div className="sm:col-span-3">
        <Field>
          <Label htmlFor="last-name">Last name</Label>
          <Input
            id="last-name"
            name="last-name"
            type="text"
            autoComplete="family-name"
          />
        </Field>
      </div>

      <div className="sm:col-span-4">
        <Field>
          <Label htmlFor="email">Email address</Label>
          <Input id="email" name="email" type="email" autoComplete="email" />
        </Field>
      </div>
    </div>
  );
}
