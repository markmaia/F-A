export const SITE_URL = 'https://fandarealestate.co.ke'
export const SITE_NAME = 'F&A Real Estate'
export const SITE_TAGLINE = 'Your Property Partner'
export const SITE_DESCRIPTION =
  'Discover properties for sale and rent in Kenya with F&A Real Estate. Find homes, land and investment opportunities with trusted real estate guidance.'
export const SITE_LOGO = `${SITE_URL}/logo.png`
export const SOCIAL = {
  facebook: 'https://www.facebook.com/share/1JQcuUE5sc/',
  instagram: 'https://www.instagram.com/faithhomes_21',
  tiktok: 'https://www.tiktok.com/@faithhomes_?_r=1&_t=ZS-9BhRwoi2526',
}
export const BUSINESS = {
  name: SITE_NAME,
  phone: '+254764675431',
  email: 'info@faithhomes.co.ke',
  whatsapp: '254764675431',
  addressLocality: 'Nairobi',
  addressCountry: 'KE',
  areaServed: ['Nairobi', 'Kiambu', 'Mombasa', 'Diani', 'Malindi', 'Nakuru'],
}

export function absoluteUrl(path: string) {
  const clean = path.startsWith('/') ? path : `/${path}`
  return `${SITE_URL}${clean}`
}

export function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-')
}
