import { useEffect, useState } from 'react'
import { useParams, Navigate } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import SEO from '../components/SEO'
import Breadcrumbs from '../components/Breadcrumbs'
import { supabase } from '../lib/supabase'
import { propertyJsonLd, propertySeoTitle, propertyMeta } from '../components/PropertySEO'
import { absoluteUrl } from '../lib/seo'
import Button3D from '../components/Button3D'

export default function PropertyDetail() {
  const { slug } = useParams<{ slug: string }>()
  const [property, setProperty] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from('properties')
        .select('*, property_images(*)')
        .eq('slug', slug)
        .eq('status', 'Active')
        .maybeSingle()
      setProperty(data)
      setLoading(false)
    })()
  }, [slug])

  if (loading) return <MainLayout><div className="py-40 text-center text-[#142D4E]/50">Loading…</div></MainLayout>
  if (!property) return <Navigate to="/properties" replace />

  const url = absoluteUrl(`/properties/${slug}`)
  const cover = property.property_images?.find((i: any) => i.is_cover)?.image_url
             ?? property.property_images?.[0]?.image_url
             ?? absoluteUrl('/og-default.jpg')

  return (
    <MainLayout>
      <SEO
        title={propertySeoTitle(property)}
        description={propertyMeta(property)}
        path={`/properties/${slug}`}
        ogImage={cover}
        ogType="product"
        jsonLd={propertyJsonLd(property, url)}
      />
      <Breadcrumbs crumbs={[
        { name: 'Home', path: '/' },
        { name: 'Properties', path: '/properties' },
        { name: property.title, path: `/properties/${slug}` },
      ]} />

      <div className="relative h-[60vh] min-h-[420px] overflow-hidden">
        <img src={cover} alt={`${property.title} — ${property.bedrooms ?? ''} bedroom ${property.property_type ?? 'property'} in ${property.location}`}
             className="absolute inset-0 w-full h-full object-cover" fetchPriority="high" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/80 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 max-w-7xl mx-auto px-6 pb-10">
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#C6A15B] font-bold">{property.status}</span>
          <h1 className="font-serif text-4xl md:text-5xl text-white mt-2">{property.title}</h1>
          <p className="text-white/80 mt-2">{property.location} · {property.price}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        <p className="text-[#142D4E]/70 leading-relaxed">{property.description}</p>
        <div className="mt-8">
          <Button3D to="/contact" variant="gold" size="lg">Enquire Now</Button3D>
        </div>
      </div>
    </MainLayout>
  )
}
