import MainLayout from '../layouts/MainLayout'
import SEO from '../components/SEO'
import { Link } from 'react-router-dom'
import PropertyCard3D from '../components/PropertyCard3D'

export default function Commercial() {
  // Hardcoded commercial properties
  const items = [
    { title: 'The Westlands Hub', loc: 'Westlands, Nairobi', price: 'KSh 120,000,000', img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800', beds: 0, baths: 0, size: '1,200 m²', tag: 'Office Space' },
    { title: 'Kilimani Retail Plaza', loc: 'Kilimani, Nairobi', price: 'KSh 85,000,000', img: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800', beds: 0, baths: 0, size: '850 m²', tag: 'Retail' },
    { title: 'Karen Business Park', loc: 'Karen, Nairobi', price: 'KSh 150,000,000', img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800', beds: 0, baths: 0, size: '2,500 m²', tag: 'Warehouse' },
  ]

  return (
    <MainLayout>
      <SEO title="Commercial Property for Sale in Nairobi | F&A Real Estate" description="Invest in high-yield commercial property in Nairobi. Offices, retail and industrial spaces in Westlands, Kilimani and Karen." path="/commercial" />
      {/* Premium Header Banner */}
      <div className="bg-[#0A1628] py-24 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1600')] bg-cover bg-center opacity-10" />
        <div className="relative z-10 max-w-3xl mx-auto px-6">
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#C6A15B] font-bold block mb-4">Investment Grade</span>
          <h1 className="font-serif text-5xl text-[#F7F5F0] mb-4">Commercial Spaces</h1>
          <p className="text-[#F7F5F0]/60 text-lg font-light">Secure high-yield commercial assets, from premium office spaces to strategic retail and industrial properties.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Filter / Tabs */}
        <div className="flex gap-8 mb-12 border-b border-[#142D4E]/10 pb-4">
          <button className="text-sm font-bold uppercase tracking-widest text-[#C6A15B] border-b-2 border-[#C6A15B] pb-4 -mb-[17px]">All Commercial</button>
          <button className="text-sm font-bold uppercase tracking-widest text-[#142D4E]/40 hover:text-[#142D4E] pb-4">Offices</button>
          <button className="text-sm font-bold uppercase tracking-widest text-[#142D4E]/40 hover:text-[#142D4E] pb-4">Retail & Industrial</button>
        </div>

        {/* Property Grid using the 3D Card Component */}
        <div className="grid md:grid-cols-3 gap-8">
          {items.map((p) => <PropertyCard3D key={p.title} property={p} />)}
        </div>
        
        {/* CTA at bottom */}
        <div className="mt-20 text-center bg-[#F7F5F0] p-12 rounded-2xl border border-[#142D4E]/5">
          <h2 className="font-serif text-3xl text-[#142D4E] mb-4">Looking for a commercial yield?</h2>
          <p className="text-[#142D4E]/60 mb-8 max-w-lg mx-auto">Our advisors can build a bespoke commercial portfolio strategy focused on long-term capital appreciation and rental yield.</p>
          <Link to="/contact" className="bg-[#142D4E] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#C6A15B] transition-colors">
            Request a Strategy Call
          </Link>
        </div>
      </div>
    </MainLayout>
  )
}