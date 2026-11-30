import { useState, useEffect } from 'react'
import MainLayout from '../layouts/MainLayout'
import SEO from '../components/SEO'
import PropertyCard3D from '../components/PropertyCard3D'
import { supabase } from '../lib/supabase'

export default function Commercial() {
  const [items, setItems] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    (async () => {
      const { data } = await supabase.from('properties').select('*, property_images(*)').eq('status', 'Available').ilike('type', '%commercial%')
      setItems(data ?? [])
      setLoading(false)
    })()
  }, [])
  return (
    <MainLayout>
      <SEO title="Commercial Property for Sale in Nairobi | F&A Real Estate" description="Invest in high-yield commercial property in Nairobi. Offices, retail and industrial spaces in Westlands, Kilimani and Karen." path="/commercial" />
      <div className="max-w-7xl mx-auto px-6 py-20">
        <h1 className="font-serif text-4xl text-[#142D4E] mb-6">Commercial</h1>
        {loading ? <p>Loading...</p> : items.length === 0 ? <p>No commercial properties found.</p> : (
          <div className="grid md:grid-cols-3 gap-8">
            {items.map(p => <PropertyCard3D key={p.id} property={{ title: p.title, loc: p.location, price: p.price, img: p.property_images?.find((i:any)=>i.is_cover)?.image_url ?? p.property_images?.[0]?.image_url ?? 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800', beds: p.bedrooms ?? 0, baths: p.bathrooms ?? 0, size: p.size ?? 'N/A', tag: p.status }} />)}
          </div>
        )}
      </div>
    </MainLayout>
  )
}
