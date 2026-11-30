import { Helmet } from 'react-helmet-async'
import { absoluteUrl, SITE_NAME, SITE_DESCRIPTION, SITE_LOGO, SITE_URL, SOCIAL } from '../lib/seo'

type JsonLd = Record<string, unknown>

interface SEOProps {
  title: string
  description: string
  path: string
  ogImage?: string
  ogType?: 'website' | 'article' | 'product'
  noindex?: boolean
  jsonLd?: JsonLd | JsonLd[]
  publishedTime?: string
  modifiedTime?: string
}

export default function SEO({
  title,
  description,
  path,
  ogImage = `${SITE_URL}/og-default.jpg`,
  ogType = 'website',
  noindex = false,
  jsonLd,
  publishedTime,
  modifiedTime,
}: SEOProps) {
  const url = absoluteUrl(path)
  const schemas = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : []

  return (
    <Helmet prioritizeSeoTags>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta name="robots" content={noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'} />

      <meta property="og:type" content={ogType} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:locale" content="en_KE" />
      {publishedTime && <meta property="article:published_time" content={publishedTime} />}
      {modifiedTime && <meta property="article:modified_time" content={modifiedTime} />}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'RealEstateAgent',
          name: SITE_NAME,
          url: SITE_URL,
          logo: SITE_LOGO,
          description: SITE_DESCRIPTION,
          telephone: '+254764675431',
          email: 'sales@faithrealty.co.ke',
          address: { '@type': 'PostalAddress', addressLocality: 'Nairobi', addressCountry: 'KE' },
          sameAs: [SOCIAL.facebook, SOCIAL.instagram, SOCIAL.tiktok],
          areaServed: ['Nairobi', 'Kiambu', 'Mombasa', 'Diani', 'Malindi', 'Nakuru'],
        })}
      </script>

      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(s)}
        </script>
      ))}
    </Helmet>
  )
}
