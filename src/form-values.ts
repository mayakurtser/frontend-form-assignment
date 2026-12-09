export type FormValues = {
  // Step 1 – Profile
  username: string;
  about: string;
  // Step 2 – Personal information
  'first-name': string;
  'last-name': string;
  email: string;
  // Step 3 – Address
  country: string;
  'street-address': string;
  city: string;
  region: string;
  'postal-code': string;
};

export const DEFAULT_VALUES: FormValues = {
  username: '',
  about: '',
  'first-name': '',
  'last-name': '',
  email: '',
  country: 'United States',
  'street-address': '',
  city: '',
  region: '',
  'postal-code': '',
};
