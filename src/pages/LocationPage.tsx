import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import SEO from '../components/SEO'
import Breadcrumbs from '../components/Breadcrumbs'
import PropertyCard3D from '../components/PropertyCard3D'
import { supabase } from '../lib/supabase'

const LOCATIONS = ['kilimani','westlands','kileleshwa','lavington','karen','runda','riverside','parklands','south-b','south-c','ruaka','syokimau','kitengela','ruiru','kiambu']

export default function LocationPage() {
  const { location } = useParams<{ location: string }>()
  const pretty = (location || '').replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase())
  const [listings, setListings] = useState<any[]>([])
  const [ready, setReady] = useState(false)

  useEffect(() => {
    (async () => {
      const { data } = await supabase.from('properties').select('*, property_images(*)')
        .eq('status', 'Available').ilike('location', `%${pretty}%`).limit(12)
      setListings(data ?? [])
      setReady(true)
    })()
  }, [pretty])

  if (!location || !LOCATIONS.includes(location)) return null
  if (ready && listings.length === 0) {
    return (
      <MainLayout>
        <SEO title={`No properties in ${pretty} currently | F&A Real Estate`} description="Explore other prime locations in Nairobi." path={`/properties-for-sale-in-${location}`} noindex />
        <div className="py-40 text-center"><h1 className="font-serif text-3xl text-[#142D4E]">No active listings in {pretty} right now.</h1>
          <Link to="/properties" className="text-[#C6A15B]">Browse all properties →</Link></div>
      </MainLayout>
    )
  }

  return (
    <MainLayout>
      <SEO
        title={`Properties for Sale in ${pretty}, Nairobi | F&A Real Estate`}
        description={`Browse properties for sale in ${pretty}, Nairobi. Apartments, homes and investment opportunities with F&A Real Estate.`}
        path={`/properties-for-sale-in-${location}`}
      />
      <Breadcrumbs crumbs={[{ name: 'Home', path: '/' }, { name: 'Locations', path: '/locations' }, { name: pretty, path: `/properties-for-sale-in-${location}` }]} />
      <div className="max-w-7xl mx-auto px-6 py-16">
        <h1 className="font-serif text-5xl text-[#142D4E]">Discover Properties for Sale in {pretty}, Nairobi</h1>
        <p className="text-[#142D4E]/60 mt-4 max-w-2xl">F&A Real Estate lists verified {listings.length > 0 ? listings.length : 'select'} properties in {pretty}. Contact our advisors for a private viewing.</p>
        <div className="grid md:grid-cols-3 gap-8 mt-12">
          {listings.map(p => <PropertyCard3D key={p.id} property={{
            title: p.title, loc: p.location, price: p.price,
            img: p.property_images?.find((i: any) => i.is_cover)?.image_url ?? p.property_images?.[0]?.image_url ?? 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
            beds: p.bedrooms ?? 0, baths: p.bathrooms ?? 0, size: p.size ?? '—', tag: p.status,
          }} />)}
        </div>
      </div>
    </MainLayout>
  )
}
