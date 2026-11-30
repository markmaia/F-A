import { useEffect, useState } from 'react'
import { useParams, Navigate, Link } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import SEO from '../components/SEO'
import Breadcrumbs from '../components/Breadcrumbs'
import { supabase } from '../lib/supabase'
import { propertyJsonLd, propertySeoTitle, propertyMeta } from '../components/PropertySEO'
import { absoluteUrl } from '../lib/seo'

export default function PropertyDetail() {
  const { slug } = useParams<{ slug: string }>()
  const [property, setProperty] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [activeImage, setActiveImage] = useState<string>('')
  const [activeIndex, setActiveIndex] = useState<number>(0)
  const [showAllAmenities, setShowAllAmenities] = useState(false)

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from('properties')
        .select('*, property_images(*)')
        .eq('slug', slug)
        .maybeSingle() 
      
      setProperty(data)
      if (data?.property_images?.length > 0) {
        const coverIndex = data.property_images.findIndex((i: any) => i.is_cover)
        const initialIndex = coverIndex >= 0 ? coverIndex : 0
        setActiveImage(data.property_images[initialIndex].url)
        setActiveIndex(initialIndex)
      }
      setLoading(false)
    })()
  }, [slug])

  if (loading) return <MainLayout><div className="py-40 text-center text-[#142D4E]/50">Loading property details…</div></MainLayout>
  if (!property) return <Navigate to="/properties" replace />

  const url = absoluteUrl(`/properties/${slug}`)
  const images = property.property_images || []
  const amenitiesList = property.amenities ? property.amenities.split(',').map((a: string) => a.trim()) : []
  
  const displayedAmenities = showAllAmenities ? amenitiesList : amenitiesList.slice(0, 6)

  const formattedPrice = typeof property.price === 'number' 
    ? `KSh ${property.price.toLocaleString()}` 
    : property.price?.toString().includes('KSh') 
      ? property.price 
      : `KSh ${Number(property.price).toLocaleString()}`

  const nextImage = () => {
    if (images.length > 1) {
      const next = (activeIndex + 1) % images.length
      setActiveIndex(next)
      setActiveImage(images[next].url)
    }
  }

  const prevImage = () => {
    if (images.length > 1) {
      const prev = (activeIndex - 1 + images.length) % images.length
      setActiveIndex(prev)
      setActiveImage(images[prev].url)
    }
  }

  return (
    <MainLayout>
      <SEO
        title={propertySeoTitle(property)}
        description={propertyMeta(property)}
        path={`/properties/${slug}`}
        ogImage={activeImage}
        ogType="product"
        jsonLd={propertyJsonLd(property, url)}
      />
      
      <Breadcrumbs crumbs={[
        { name: 'Home', path: '/' },
        { name: 'Properties', path: '/properties' },
        { name: property.title, path: `/properties/${slug}` },
      ]} />

      <div className="max-w-7xl mx-auto px-6 py-8">
        
        {/* HEADER INFO */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-[#C6A15B] text-[#142D4E] text-[9px] font-bold uppercase tracking-widest px-2 py-1 rounded-sm">
              {property.listing_type || 'For Sale'}
            </span>
            <span className="bg-[#142D4E] text-white text-[9px] font-bold uppercase tracking-widest px-2 py-1 rounded-sm">
              {property.type || 'Property'}
            </span>
          </div>
          <h1 className="font-serif text-3xl md:text-4xl text-[#142D4E] mb-1">{property.title}</h1>
          <p className="text-[#142D4E]/60 text-base flex items-center gap-1.5">
            <svg className="w-4 h-4 text-[#C6A15B]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
            {property.location}, {property.county}
          </p>
        </div>

        {/* IMAGE GALLERY */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-8 h-[380px]">
          
          {/* Main Large Image with Arrows */}
          <div className="md:col-span-3 rounded-xl overflow-hidden bg-gray-100 relative group">
            <img src={activeImage} alt={property.title} className="w-full h-full object-cover" />
            
            {/* Arrows (Only show if more than 1 image) */}
            {images.length > 1 && (
              <>
                <button 
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/40 hover:bg-black/70 text-white rounded-full flex items-center justify-center backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                </button>
                <button 
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/40 hover:bg-black/70 text-white rounded-full flex items-center justify-center backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                </button>
              </>
            )}
          </div>

          {/* Thumbnails */}
          <div className="hidden md:flex flex-col gap-3 h-full overflow-y-auto pr-1">
            {images.map((img: any, idx: number) => (
              <button 
                key={img.id || img.url} 
                onClick={() => {
                  setActiveImage(img.url)
                  setActiveIndex(idx)
                }}
                className={`h-24 w-full rounded-lg overflow-hidden border-2 transition-all shrink-0 ${activeImage === img.url ? 'border-[#C6A15B]' : 'border-transparent opacity-70 hover:opacity-100'}`}
              >
                <img src={img.url} alt="Thumbnail" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* CONTENT GRID */}
        <div className="grid md:grid-cols-3 gap-8">
          
          {/* LEFT COLUMN: Details */}
          <div className="md:col-span-2 space-y-8">
            
            {/* Key Specs */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 p-4 bg-[#F7F5F0] rounded-xl border border-[#142D4E]/5">
              <div>
                <p className="text-[9px] uppercase tracking-widest text-[#142D4E]/50 font-bold mb-0.5">Bedrooms</p>
                <p className="font-serif text-xl text-[#142D4E]">{property.bedrooms || 0}</p>
              </div>
              <div>
                <p className="text-[9px] uppercase tracking-widest text-[#142D4E]/50 font-bold mb-0.5">Bathrooms</p>
                <p className="font-serif text-xl text-[#142D4E]">{property.bathrooms || 0}</p>
              </div>
              <div>
                <p className="text-[9px] uppercase tracking-widest text-[#142D4E]/50 font-bold mb-0.5">Size</p>
                <p className="font-serif text-xl text-[#142D4E]">{property.size ? `${property.size} m²` : 'N/A'}</p>
              </div>
              <div>
                <p className="text-[9px] uppercase tracking-widest text-[#142D4E]/50 font-bold mb-0.5">Type</p>
                <p className="font-serif text-xl text-[#142D4E]">{property.type}</p>
              </div>
            </div>

            {/* Description */}
            <section>
              <h2 className="font-serif text-xl text-[#142D4E] mb-3 border-b border-[#142D4E]/10 pb-2">Description</h2>
              <p className="text-[#142D4E]/70 text-sm leading-relaxed whitespace-pre-wrap">{property.description}</p>
            </section>

            {/* Amenities */}
            {amenitiesList.length > 0 && (
              <section>
                <h2 className="font-serif text-xl text-[#142D4E] mb-3 border-b border-[#142D4E]/10 pb-2">Amenities</h2>
                <ul className="grid grid-cols-2 gap-y-3 gap-x-6">
                  {displayedAmenities.map((amenity: string, i: number) => (
                    <li key={i} className="flex items-center gap-2 text-[#142D4E]/80 text-sm">
                      <svg className="w-4 h-4 text-[#C6A15B] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                      {amenity}
                    </li>
                  ))}
                </ul>
                {amenitiesList.length > 6 && (
                  <button onClick={() => setShowAllAmenities(!showAllAmenities)} className="mt-3 text-[#C6A15B] font-bold text-xs hover:underline">
                    {showAllAmenities ? 'Show Less' : `Show All ${amenitiesList.length} Amenities`}
                  </button>
                )}
              </section>
            )}
          </div>

          {/* RIGHT COLUMN: Sidebar */}
          <div className="md:col-span-1">
            <div className="bg-[#142D4E] text-white p-6 rounded-2xl sticky top-24 shadow-lg">
              <p className="text-[9px] uppercase tracking-widest text-[#C6A15B] font-bold mb-1">Price</p>
              <p className="font-serif text-2xl text-white mb-5">
                {formattedPrice}
              </p>
              
              <div className="space-y-2 mb-6">
                <div className="flex justify-between text-xs text-white/70 border-b border-white/10 pb-2">
                  <span>Viewing Fee</span>
                  <span className="text-white">{property.viewing_fee ? `KSh ${property.viewing_fee}` : 'Free'}</span>
                </div>
                <div className="flex justify-between text-xs text-white/70 border-b border-white/10 pb-2">
                  <span>Listing Type</span>
                  <span className="text-white">{property.listing_type}</span>
                </div>
                <div className="flex justify-between text-xs text-white/70 border-b border-white/10 pb-2">
                  <span>Status</span>
                  <span className="text-white">{property.status}</span>
                </div>
              </div>

              <a 
                href={`https://wa.me/254764675431?text=Hello F&A, I am interested in ${property.title} (${property.slug})`} 
                target="_blank" 
                rel="noreferrer"
                className="w-full bg-[#C6A15B] hover:bg-white text-[#142D4E] font-bold text-xs uppercase tracking-widest py-3 rounded-lg transition-colors flex justify-center items-center gap-2 mb-2"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                WhatsApp Agent
              </a>
              <Link to="/contact" className="w-full border border-white/20 hover:bg-white/10 text-white font-bold text-xs uppercase tracking-widest py-3 rounded-lg transition-colors flex justify-center items-center">
                Send an Inquiry
              </Link>

            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}