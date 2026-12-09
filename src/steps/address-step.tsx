import { useFormContext } from 'react-hook-form';
import { COUNTRIES } from '../cities';
import { Field, Label } from '../components/fieldset';
import { Input } from '../components/input';
import { Select } from '../components/select';
import type { FormValues } from '../form-values';
import { FieldError, useFieldProps } from './form-field';

export function AddressStep() {
  const field = useFieldProps();
  const { getValues, trigger } = useFormContext<FormValues>();
  const countryProps = field('country');

  return (
    <div className="grid max-w-2xl grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
      <div className="sm:col-span-3">
        <Field>
          <Label htmlFor="country">Country</Label>
          <Select
            id="country"
            {...countryProps}
            autoComplete="country-name"
            // The form only re-checks the field that changed, so a typed city
            // would keep its old result after the country changes. Skipped
            // while city is empty so "required" doesn't show up early.
            onChange={async (event) => {
              await countryProps.onChange(event);
              if (getValues('city')) trigger('city');
            }}
          >
            <option value="">Select a country</option>
            {COUNTRIES.map((country) => (
              <option key={country}>{country}</option>
            ))}
          </Select>
          <FieldError name="country" />
        </Field>
      </div>

      <div className="col-span-full">
        <Field>
          <Label htmlFor="street-address">Street address</Label>
          <Input
            id="street-address"
            {...field('street-address')}
            type="text"
            autoComplete="street-address"
          />
          <FieldError name="street-address" />
        </Field>
      </div>

      <div className="sm:col-span-2 sm:col-start-1">
        <Field>
          <Label htmlFor="city">City</Label>
          <Input
            id="city"
            {...field('city')}
            type="text"
            autoComplete="address-level2"
          />
          <FieldError name="city" />
        </Field>
      </div>

      <div className="sm:col-span-2">
        <Field>
          <Label htmlFor="region">State / Province</Label>
          <Input
            id="region"
            {...field('region')}
            type="text"
            autoComplete="address-level1"
          />
          <FieldError name="region" />
        </Field>
      </div>

      <div className="sm:col-span-2">
        <Field>
          <Label htmlFor="postal-code">ZIP / Postal code</Label>
          <Input
            id="postal-code"
            {...field('postal-code')}
            type="text"
            autoComplete="postal-code"
          />
          <FieldError name="postal-code" />
        </Field>
      </div>
    </div>
  );
}
