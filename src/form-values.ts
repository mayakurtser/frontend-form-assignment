import { z } from 'zod';
import { CITIES_BY_COUNTRY } from './cities';

const required = (label: string) =>
  z.string().trim().min(1, `${label} is required`);

export const formSchema = z
  .object({
    // Step 1 – Profile
    username: required('Username').min(
      3,
      'Username must be at least 3 characters',
    ),
    about: required('About'),
    // Step 2 – Personal information
    'first-name': required('First name'),
    'last-name': required('Last name'),
    // `pipe` only checks the format once the field is non-empty, so an empty
    // field shows "required" rather than "invalid".
    email: required('Email address').pipe(
      z.email('Enter a valid email address'),
    ),
    // Step 3 – Address
    country: z.string().min(1, 'Select a country'),
    'street-address': required('Street address'),
    city: required('City'),
    region: required('State / Province'),
    'postal-code': required('ZIP / Postal code'),
  })
  // The city rule needs the country too, so it lives on the object rather
  // than on the `city` field. The issue is reported on `city` so it shows
  // under that input.
  .superRefine(({ country, city }, ctx) => {
    // Empty values are covered by the "required" messages above.
    if (!country || !city) return;

    const cities = CITIES_BY_COUNTRY[country] ?? [];
    const isKnownCity = cities.some(
      (name) => name.toLowerCase() === city.toLowerCase(),
    );
    if (!isKnownCity) {
      ctx.addIssue({
        code: 'custom',
        path: ['city'],
        message: `Enter a valid city in ${country}`,
      });
    }
  });

export type FormValues = z.infer<typeof formSchema>;

export type FieldName = keyof FormValues;

export const DEFAULT_VALUES: FormValues = {
  username: '',
  about: '',
  'first-name': '',
  'last-name': '',
  email: '',
  country: '',
  'street-address': '',
  city: '',
  region: '',
  'postal-code': '',
};
