import type { Property } from '../types/property'

export function propertyJsonLd(p: Property, url: string) {
  return {
    '@context': 'https://schema.org',
    '@type': p.propertyType === 'Apartment' ? 'Apartment' : 'Residence',
    name: p.title,
    description: p.description?.slice(0, 300),
    url,
    image: p.images?.map((i) => i.image_url) ?? [],
    numberOfRooms: p.bedrooms,
    numberOfBathroomsTotal: p.bathrooms,
    floorSize: p.size ? { '@type': 'QuantitativeValue', value: p.size } : undefined,
    address: { '@type': 'PostalAddress', addressLocality: p.location, addressCountry: 'KE' },
    offers: {
      '@type': 'Offer',
      price: p.price,
      priceCurrency: 'KES',
      availability: p.status === 'Active' ? 'https://schema.org/InStock' : 'https://schema.org/SoldOut',
      url,
    },
  }
}

export function propertySeoTitle(p: Property) {
  const beds = p.bedrooms ? `${p.bedrooms} Bedroom ` : ''
  return `${beds}${p.propertyType ?? 'Property'} for ${p.status === 'For Rent' ? 'Rent' : 'Sale'} in ${p.location} | F&A Real Estate`
}

export function propertyMeta(p: Property) {
  const beds = p.bedrooms ? `${p.bedrooms}-bedroom ` : ''
  const price = p.price ? `Priced at ${p.price}. ` : ''
  return `Explore this ${beds}${p.propertyType?.toLowerCase() ?? 'property'} in ${p.location}. ${price}View photos, amenities and enquire with F&A Real Estate.`
}
