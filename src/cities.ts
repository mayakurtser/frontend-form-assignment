// Single source for the country select and the city validation rule, so the
// two can't drift apart.
export const CITIES_BY_COUNTRY: Record<string, readonly string[]> = {
  'United States': [
    'New York',
    'Los Angeles',
    'Chicago',
    'Houston',
    'San Francisco',
  ],
  Canada: ['Toronto', 'Vancouver', 'Montreal', 'Calgary', 'Ottawa'],
  Mexico: ['Mexico City', 'Guadalajara', 'Monterrey', 'Puebla', 'Tijuana'],
};

export const COUNTRIES = Object.keys(CITIES_BY_COUNTRY);
