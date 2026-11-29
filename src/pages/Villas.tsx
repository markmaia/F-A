import MainLayout from '../layouts/MainLayout'
import { Link } from 'react-router-dom'
import PropertyCard3D from '../components/PropertyCard3D'

export default function Villas() {
  // Hardcoded properties for now
  const items = [
    { title: 'Casa Lumen', loc: 'Karen, Nairobi', price: 'KSh 48,500,000', img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800', beds: 4, baths: 3, size: '320 m²', tag: 'Ready' },
    { title: 'The Dune House', loc: 'Diani Beach', price: 'KSh 32,000,000', img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800', beds: 3, baths: 2, size: '210 m²', tag: 'Ready' },
    { title: 'Riverside Manor', loc: 'Riverside, Nairobi', price: 'KSh 65,000,000', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800', beds: 5, baths: 4, size: '450 m²', tag: 'Ongoing' },
  ]

  return (
    <MainLayout>
      {/* Premium Header Banner */}
      <div className="bg-[#0A1628] py-24 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600')] bg-cover bg-center opacity-10" />
        <div className="relative z-10 max-w-3xl mx-auto px-6">
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#C6A15B] font-bold block mb-4">Exclusive Collection</span>
          <h1 className="font-serif text-5xl text-[#F7F5F0] mb-4">Luxury Villas</h1>
          <p className="text-[#F7F5F0]/60 text-lg font-light">Discover our exclusive collection of private villas and estates across Kenya's most prestigious neighbourhoods.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Filter / Tabs */}
        <div className="flex gap-4 mb-12 border-b border-[#142D4E]/10 pb-4">
          <button className="text-sm font-bold uppercase tracking-widest text-[#C6A15B] border-b-2 border-[#C6A15B] pb-4 -mb-[17px]">All Villas</button>
          <button className="text-sm font-bold uppercase tracking-widest text-[#142D4E]/40 hover:text-[#142D4E] pb-4">Ready to Move</button>
          <button className="text-sm font-bold uppercase tracking-widest text-[#142D4E]/40 hover:text-[#142D4E] pb-4">Under Construction</button>
        </div>

        {/* Property Grid using the 3D Card Component */}
        <div className="grid md:grid-cols-3 gap-8">
          {items.map((p) => <PropertyCard3D key={p.title} property={p} />)}
        </div>
        
        {/* CTA at bottom */}
        <div className="mt-20 text-center bg-[#F7F5F0] p-12 rounded-2xl border border-[#142D4E]/5">
          <h2 className="font-serif text-3xl text-[#142D4E] mb-4">Looking for something specific?</h2>
          <p className="text-[#142D4E]/60 mb-8 max-w-lg mx-auto">We have access to off-market villas not listed here. Contact our senior advisory team for private viewings.</p>
          <Link to="/contact" className="bg-[#142D4E] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#C6A15B] transition-colors">
            Request a Private Tour
          </Link>
        </div>
      </div>
    </MainLayout>
  )
}