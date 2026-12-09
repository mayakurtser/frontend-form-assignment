import { useFormContext } from 'react-hook-form';
import { Field, Label } from '../components/fieldset';
import { Input } from '../components/input';
import { Select } from '../components/select';
import type { FormValues } from '../form-values';

export function AddressStep() {
  const { register } = useFormContext<FormValues>();

  return (
    <div className="grid max-w-2xl grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
      <div className="sm:col-span-3">
        <Field>
          <Label htmlFor="country">Country</Label>
          <Select
            id="country"
            {...register('country')}
            autoComplete="country-name"
          >
            <option>United States</option>
            <option>Canada</option>
            <option>Mexico</option>
          </Select>
        </Field>
      </div>

      <div className="col-span-full">
        <Field>
          <Label htmlFor="street-address">Street address</Label>
          <Input
            id="street-address"
            {...register('street-address')}
            type="text"
            autoComplete="street-address"
          />
        </Field>
      </div>

      <div className="sm:col-span-2 sm:col-start-1">
        <Field>
          <Label htmlFor="city">City</Label>
          <Input
            id="city"
            {...register('city')}
            type="text"
            autoComplete="address-level2"
          />
        </Field>
      </div>

      <div className="sm:col-span-2">
        <Field>
          <Label htmlFor="region">State / Province</Label>
          <Input
            id="region"
            {...register('region')}
            type="text"
            autoComplete="address-level1"
          />
        </Field>
      </div>

      <div className="sm:col-span-2">
        <Field>
          <Label htmlFor="postal-code">ZIP / Postal code</Label>
          <Input
            id="postal-code"
            {...register('postal-code')}
            type="text"
            autoComplete="postal-code"
          />
        </Field>
      </div>
    </div>
  );
}
