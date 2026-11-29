import MainLayout from '../layouts/MainLayout'
import SEO from '../components/SEO'
import { Link } from 'react-router-dom'
import PropertyCard3D from '../components/PropertyCard3D'

export default function Apartments() {
  // Hardcoded apartment properties
  const items = [
    { title: 'Residence 34', loc: 'Kilimani, Nairobi', price: 'KSh 95,000 / month', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800', beds: 2, baths: 2, size: '120 m²', tag: 'For Rent' },
    { title: 'The Westlands Loft', loc: 'Westlands, Nairobi', price: 'KSh 24,000,000', img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800', beds: 3, baths: 2, size: '180 m²', tag: 'For Sale' },
    { title: 'Skyline Penthouse', loc: 'Upper Hill, Nairobi', price: 'KSh 45,000,000', img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800', beds: 4, baths: 4, size: '250 m²', tag: 'For Sale' },
  ]

  return (
    <MainLayout>
      <SEO title="Apartments for Sale & Rent in Nairobi | F&A Real Estate" description="Explore modern apartments, lofts and penthouses for sale and rent in Nairobi's best neighbourhoods including Kilimani, Westlands and Upper Hill." path="/apartments" />
      {/* Premium Header Banner */}
      <div className="bg-[#0A1628] py-24 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1600')] bg-cover bg-center opacity-10" />
        <div className="relative z-10 max-w-3xl mx-auto px-6">
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#C6A15B] font-bold block mb-4">Urban Living</span>
          <h1 className="font-serif text-5xl text-[#F7F5F0] mb-4">Modern Apartments</h1>
          <p className="text-[#F7F5F0]/60 text-lg font-light">Explore high-end apartments, lofts, and penthouses in Nairobi's most connected and vibrant neighbourhoods.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Filter / Tabs */}
        <div className="flex gap-8 mb-12 border-b border-[#142D4E]/10 pb-4">
          <button className="text-sm font-bold uppercase tracking-widest text-[#C6A15B] border-b-2 border-[#C6A15B] pb-4 -mb-[17px]">All Apartments</button>
          <button className="text-sm font-bold uppercase tracking-widest text-[#142D4E]/40 hover:text-[#142D4E] pb-4">Ready to Move</button>
          <button className="text-sm font-bold uppercase tracking-widest text-[#142D4E]/40 hover:text-[#142D4E] pb-4">Off-Plan</button>
        </div>

        {/* Property Grid using the 3D Card Component */}
        <div className="grid md:grid-cols-3 gap-8">
          {items.map((p) => <PropertyCard3D key={p.title} property={p} />)}
        </div>
        
        {/* CTA at bottom */}
        <div className="mt-20 text-center bg-[#F7F5F0] p-12 rounded-2xl border border-[#142D4E]/5">
          <h2 className="font-serif text-3xl text-[#142D4E] mb-4">Looking for an off-plan investment?</h2>
          <p className="text-[#142D4E]/60 mb-8 max-w-lg mx-auto">Get early access to the best upcoming apartment developments with flexible payment plans.</p>
          <Link to="/contact" className="bg-[#142D4E] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#C6A15B] transition-colors">
            Speak to an Advisor
          </Link>
        </div>
      </div>
    </MainLayout>
  )
}