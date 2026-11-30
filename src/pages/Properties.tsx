import { useState, useEffect } from 'react'
import MainLayout from '../layouts/MainLayout'
import SEO from '../components/SEO'
import PropertyCard3D from '../components/PropertyCard3D'
import { supabase } from '../lib/supabase'

export default function Properties() {
  const [featuredProperties, setFeaturedProperties] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProperties = async () => {
      const { data, error } = await supabase
        .from('properties')
        .select('*, property_images(*)')
        .eq('status', 'Available')
        .limit(3)

      if (error) {
        console.error('Error fetching properties:', error)
      } else {
        setFeaturedProperties(data || [])
      }
      setLoading(false)
    }

    fetchProperties()
  }, [])

  return (
    <MainLayout>
      <SEO title="Properties for Sale & Rent in Kenya | F&A Real Estate Portfolio" description="Browse our exclusive portfolio of properties for sale and rent across Nairobi, Kiambu and the Kenyan coast. Private viewings available." path="/properties" />
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#C6A15B] font-bold block mb-2">Exclusive Portfolio</span>
            <h2 className="font-serif text-4xl text-[#142D4E]">Featured Listings.</h2>
          </div>
          <p className="text-sm text-[#142D4E]/60 mt-4 md:mt-0 max-w-sm">
            A selection of our most sought-after properties. Contact us for private viewings.
          </p>
        </div>

        {loading ? (
          <div className="text-center py-20 text-[#142D4E]/50">Loading properties...</div>
        ) : featuredProperties.length === 0 ? (
          <div className="text-center py-20 bg-[#F7F5F0] rounded-2xl border border-[#142D4E]/5">
            <h3 className="font-serif text-2xl text-[#142D4E] mb-2">No Properties Found</h3>
            <p className="text-[#142D4E]/60">There are currently no active properties in the database. Please check back later.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            {featuredProperties.map((p) => (
              // REMOVED the <Link> wrapper because the card handles its own routing now
              <PropertyCard3D 
                key={p.id} 
                property={{
                  title: p.title,
                  loc: p.location,
                  price: p.price,
                  img: (p.property_images?.find((i:any)=>i.is_cover)?.url) || (p.property_images?.[0]?.url) || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
                  beds: p.bedrooms || 3,
                  baths: p.bathrooms || 2,
                  size: p.size ? `${p.size} m²` : 'N/A',
                  tag: p.status,
                  slug: p.slug // <--- Make sure to pass the slug!
                }} 
              />
            ))}
          </div>
        )}
      </section>
    </MainLayout>
  )
}