import { useState, useEffect } from 'react'
import MainLayout from '../layouts/MainLayout'
import SEO from '../components/SEO'
import PropertyCard3D from '../components/PropertyCard3D'
import { supabase } from '../lib/supabase'

export default function Apartments() {
  const [items, setItems] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    (async () => {
      const { data } = await supabase.from('properties').select('*, property_images(*)').eq('status', 'Available').ilike('type', '%apartment%')
      setItems(data ?? [])
      setLoading(false)
    })()
  }, [])
  return (
    <MainLayout>
      <SEO title="Apartments for Sale & Rent in Nairobi | F&A Real Estate" description="Explore modern apartments, lofts and penthouses for sale and rent in Nairobi's best neighbourhoods including Kilimani, Westlands and Upper Hill." path="/apartments" />
      <div className="max-w-7xl mx-auto px-6 py-20">
        <h1 className="font-serif text-4xl text-[#142D4E] mb-6">Apartments</h1>
        {loading ? <p>Loading...</p> : items.length === 0 ? <p>No apartments found.</p> : (
          <div className="grid md:grid-cols-3 gap-8">
            {items.map(p => <PropertyCard3D key={p.id} property={{ title: p.title, loc: p.location, price: p.price, img: p.property_images?.find((i:any)=>i.is_cover)?.image_url ?? p.property_images?.[0]?.image_url ?? 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800', beds: p.bedrooms ?? 0, baths: p.bathrooms ?? 0, size: p.size ?? 'N/A', tag: p.status }} />)}
          </div>
        )}
      </div>
    </MainLayout>
  )
}
