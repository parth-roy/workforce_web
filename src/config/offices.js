export const METROMITRA_OFFICES = [
  {
    key: 'west-bengal',
    badge: 'West Bengal Office (Registered HQ)',
    shortLabel: 'Barrackpore, West Bengal',
    streetAddress: '1/2, Bhattacharjee Para, Ghosh Para Road, Barrackpore',
    addressLocality: 'Barrackpore',
    addressRegion: 'West Bengal',
    postalCode: '700120',
    addressCountry: 'IN',
    fullAddress:
      '1/2, Bhattacharjee Para, Ghosh Para Road, Barrackpore, North 24 Parganas, West Bengal - 700120, India',
    mapsUrl:
      'https://maps.google.com/?q=1/2,+Bhattacharjee+Para,+Ghosh+Para+Road,+Barrackpore,+West+Bengal+700120',
  },
  {
    key: 'karnataka',
    badge: 'Karnataka Office (Bengaluru)',
    shortLabel: 'HSR Layout, Bengaluru, Karnataka',
    streetAddress:
      'No. 2, 3rd Floor, Khata No. 41/2, Near Service Road, Outer Ring Road, 6th Sector (Near JSS Public School), HSR Layout',
    addressLocality: 'Bengaluru',
    addressRegion: 'Karnataka',
    postalCode: '560102',
    addressCountry: 'IN',
    fullAddress:
      'No. 2, 3rd Floor, Khata No. 41/2, Near Service Road, Outer Ring Road, 6th Sector (Near JSS Public School), HSR Layout, Bengaluru, Karnataka - 560102, India',
    mapsUrl:
      'https://maps.google.com/?q=No.+2,+Khata+No.+41/2,+Outer+Ring+Road,+6th+Sector,+HSR+Layout,+Bengaluru,+Karnataka+560102',
  },
];

export const METROMITRA_POSTAL_SCHEMAS = METROMITRA_OFFICES.map((office) => ({
  '@type': 'PostalAddress',
  name: office.badge,
  streetAddress: office.streetAddress,
  addressLocality: office.addressLocality,
  addressRegion: office.addressRegion,
  postalCode: office.postalCode,
  addressCountry: office.addressCountry,
}));
