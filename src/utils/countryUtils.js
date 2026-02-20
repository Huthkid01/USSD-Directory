export const getCountryCode = (countryName) => {
  const map = {
    'Nigeria': 'ng',
    'Kenya': 'ke',
    'South Africa': 'za',
    'Ghana': 'gh',
    'Uganda': 'ug',
    'Tanzania': 'tz',
    'Egypt': 'eg',
    'Rwanda': 'rw',
    'Zambia': 'zm',
    'Zimbabwe': 'zw',
    'Ethiopia': 'et',
    'Morocco': 'ma',
    'Senegal': 'sn',
    'Cameroon': 'cm',
    'Ivory Coast': 'ci',
    'Angola': 'ao'
  };
  return map[countryName] || 'un';
};
