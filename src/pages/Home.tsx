import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView, animate } from 'framer-motion'
import MainLayout from '../layouts/MainLayout'
import SEO from '../components/SEO'
import cp5 from '../assets/cp5.jpeg'
import { supabase } from '../lib/supabase'
import faithImg from '../assets/faith.jpeg'
import Button3D from '../components/Button3D'
import Hero from '../components/Hero'
import DiasporaGlobe from '../components/DiasporaGlobe'
import PropertyCard3D from '../components/PropertyCard3D'

// --- DATA ---

const locs = [
  { name: 'Nairobi', desc: 'Modern urban living, residential communities, and premium investment opportunities.', img: cp5 },
  { name: 'Kiambu', desc: 'Serene residential developments and family homes.', img: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=900' },
  { name: 'Mombasa', desc: 'Coastal properties, holiday homes, and long-term investments.', img: cp5 },
  { name: 'Diani', desc: 'Beautiful coastal residences and luxury holiday properties.', img: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=900' },
  { name: 'Malindi', desc: 'Beachfront living and investment opportunities.', img: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=900' },
  { name: 'Nakuru', desc: 'Growing residential and investment market.', img: 'https://images.unsplash.com/photo-1605146769289-440113cc3d00?w=900' },
]

const reviews = [
  { name: 'Sarah M.', role: 'Diaspora Investor, London', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200', text: 'F&A handled everything from virtual tours to legal verification. I bought a home in Lavington without leaving the UK. Seamless, transparent, and deeply professional.' },
  { name: 'James K.', role: 'Property Developer, Nairobi', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200', text: 'I have worked with many agencies in Kenya, but the market insight and discretion provided by the F&A team is unmatched. They secure off-market deals that others simply cannot access.' },
  { name: 'Amina R.', role: 'Homeowner, Karen', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200', text: 'They understood exactly what my family needed. The entire acquisition process, from the first viewing to the final handover, was effortless and incredibly well-managed.' },
]

// --- ANIMATED COUNTER COMPONENT ---
function AnimatedCounter({ from = 0, to, suffix = "", duration = 2 }: { from?: number, to: number, suffix?: string, duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "-50px" })

  useEffect(() => {
    if (inView && ref.current) {
      const controls = animate(from, to, {
        duration,
        ease: "easeOut",
        onUpdate(value) {
          if (ref.current) {
            ref.current.textContent = Math.round(value).toLocaleString() + suffix
          }
        }
      })
      return () => controls.stop()
    }
  }, [inView, from, to, suffix, duration])

  return <span ref={ref} />
}

export default function Home() {
  const newsletterRef = useRef<HTMLFormElement>(null)
  const [active, setActive] = useState(0)
  const a = locs[active]
  
  const [featuredProperties, setFeaturedProperties] = useState<any[]>([])
  const [loadingFeatured, setLoadingFeatured] = useState(true)

  // Fetch featured properties
  useEffect(() => {
    const fetchFeatured = async () => {
      const { data } = await supabase
        .from('properties')
        .select('*, property_images(*)')
        .eq('status', 'Available')
        .eq('is_featured', true)
        .limit(3)
      
      if (data) setFeaturedProperties(data)
      setLoadingFeatured(false)
    }
    fetchFeatured()
  }, [])

  return (
    <MainLayout>
      <SEO 
        title="F&A Real Estate Kenya | Properties for Sale, Rent & Investment" 
        description="Discover properties for sale and rent in Kenya with F&A Real Estate. Find homes, land and investment opportunities with trusted real estate guidance." 
        path="/" 
      />
      <Hero />

      {/* 1. TRUST BAR */}
      <div className="bg-[#0A1628] border-y border-white/10 py-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center md:justify-between items-center gap-8 opacity-50">
          <span className="text-white text-xs font-serif tracking-widest uppercase">Featured In</span>
          <span className="text-white text-lg font-serif italic">Business Daily</span>
          <span className="text-white text-lg font-serif italic">Standard Media</span>
          <span className="text-white text-lg font-serif italic">Kenya Property</span>
          <span className="text-white text-lg font-serif italic">Real Estate Today</span>
        </div>
      </div>

      {/* SEARCH SECTION */}
      <section className="relative z-20 max-w-5xl mx-auto px-6 -mt-8 mb-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.6 }}
          className="bg-[#F7F5F0] rounded-2xl shadow-2xl p-4 md:p-6 border border-[#C6A15B]/20 flex flex-col md:flex-row gap-4 items-end"
        >
          <div className="flex-1 w-full space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-[#142D4E]/60 font-bold ml-1">Status</label>
            <select className="w-full bg-white border border-[#142D4E]/10 p-3 rounded-lg text-sm text-[#142D4E] focus:outline-none focus:border-[#C6A15B]">
              <option>Buy</option><option>Rent</option>
            </select>
          </div>
          <div className="flex-1 w-full space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-[#142D4E]/60 font-bold ml-1">Location</label>
            <input placeholder="e.g. Karen, Nairobi" className="w-full bg-white border border-[#142D4E]/10 p-3 rounded-lg text-sm text-[#142D4E] focus:outline-none focus:border-[#C6A15B]"/>
          </div>
          <div className="flex-1 w-full space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-[#142D4E]/60 font-bold ml-1">Property Type</label>
            <select className="w-full bg-white border border-[#142D4E]/10 p-3 rounded-lg text-sm text-[#142D4E] focus:outline-none focus:border-[#C6A15B]">
              <option>Villa</option><option>Apartment</option><option>Commercial</option></select>
          </div>
          <div className="w-full md:w-auto">
            <Link to="/properties" className="w-full md:w-auto inline-flex justify-center items-center bg-[#142D4E] hover:bg-[#C6A15B] text-white px-8 py-3 rounded-lg transition-colors h-[46px] text-sm font-semibold tracking-wide">
              Search
            </Link>
          </div>
        </motion.div>
      </section>

      {/* FEATURED PROPERTIES */}
      {!loadingFeatured && featuredProperties.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 py-16 border-b border-[#142D4E]/5">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
            <div>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#C6A15B] font-bold block mb-2">Premium Selection</span>
              <h2 className="font-serif text-4xl text-[#142D4E]">Featured Properties.</h2>
            </div>
            <Link to="/properties" className="text-[#C6A15B] border-b border-[#C6A15B] pb-1 text-sm font-semibold hover:text-[#142D4E] hover:border-[#142D4E] transition-colors mt-4 md:mt-0">
              View All Properties
            </Link>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {featuredProperties.map((p) => (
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
                  slug: p.slug
                }} 
              />
            ))}
          </div>
        </section>
      )}

      {/* 2. ANIMATED STATS COUNTERS */}
      <section className="max-w-7xl mx-auto px-6 py-16 border-b border-[#142D4E]/5">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <h3 className="font-serif text-4xl md:text-5xl text-[#142D4E]">
              KSh <AnimatedCounter to={2.5} suffix="B+" />
            </h3>
            <p className="text-[10px] uppercase tracking-widest text-[#C6A15B] mt-2 font-bold">Property Sold</p>
          </div>
          <div>
            <h3 className="font-serif text-4xl md:text-5xl text-[#142D4E]">
              <AnimatedCounter to={150} suffix="+" />
            </h3>
            <p className="text-[10px] uppercase tracking-widest text-[#C6A15B] mt-2 font-bold">Happy Clients</p>
          </div>
          <div>
            <h3 className="font-serif text-4xl md:text-5xl text-[#142D4E]">
              <AnimatedCounter to={5} />
            </h3>
            <p className="text-[10px] uppercase tracking-widest text-[#C6A15B] mt-2 font-bold">Years Expertise</p>
          </div>
          <div>
            <h3 className="font-serif text-4xl md:text-5xl text-[#142D4E]">
              <AnimatedCounter to={6} />
            </h3>
            <p className="text-[10px] uppercase tracking-widest text-[#C6A15B] mt-2 font-bold">Prime Locations</p>
          </div>
        </div>
      </section>

      {/* EDITORIAL VALUES */}
      <section className="max-w-7xl mx-auto px-6 py-20 relative">
        <div className="absolute top-0 right-10 text-[150px] font-serif text-[#142D4E]/5 leading-none select-none pointer-events-none">F&A</div>
        <div className="grid md:grid-cols-4 gap-8 relative z-10">
          {[
            ['01', 'Trusted & Secure', 'Every transaction is heavily vetted. Your property and your capital are protected.'],
            ['02', 'Expert Guidance', 'Professional guidance to help you make informed and confident decisions.'],
            ['03', 'Complete Solutions', 'Buying, selling, renting, leasing, and managing properties under one roof.'],
            ['04', 'Diaspora Reach', 'Helping Kenyans abroad invest back home with confidence, transparency, and peace of mind.'],
          ].map(([num, t, d], i) => (
            <motion.div
              key={t}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="group"
            >
              <div className="w-full h-[1px] bg-[#142D4E]/10 relative mb-6">
                <div className="absolute top-0 left-0 h-full w-0 bg-[#C6A15B] transition-all duration-500 group-hover:w-full" />
              </div>
              <span className="text-[#C6A15B] font-serif text-xl italic">{num}.</span>
              <h3 className="font-serif text-xl text-[#142D4E] mt-2 mb-3">{t}</h3>
              <p className="text-sm text-[#142D4E]/60 leading-relaxed">{d}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-[#142D4E] py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-12 items-end mb-16">
            <div className="md:w-1/2">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#C6A15B] font-bold block mb-4">The F&A Standard</span>
              <h2 className="font-serif text-4xl md:text-5xl text-[#F7F5F0] leading-tight">
                Why clients choose<br />our expertise.
              </h2>
            </div>
            <div className="md:w-1/2">
              <p className="text-[#F7F5F0]/60 leading-relaxed font-light text-lg">
                We operate beyond the traditional brokerage model. We act as advisors, protecting your interests, securing the right value, and ensuring your real estate journey is seamless.
              </p>
            </div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              ['Trusted & Secure', 'Your property, our priority. We handle all legalities with rigorous due diligence.'],
              ['Professional Guidance', 'Expert advice at every step. Senior advisors, not junior agents.'],
              ['Nationwide Reach', 'Supporting clients in Kenya and the diaspora with on-the-ground presence.'],
            ].map(([t, d], i) => (
              <motion.div 
                key={t}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="border-t border-[#F7F5F0]/20 pt-6 group hover:border-[#C6A15B] transition-colors duration-500"
              >
                <h3 className="font-serif text-2xl text-[#F7F5F0] group-hover:text-[#C6A15B] transition-colors mb-3">{t}</h3>
                <p className="text-[#F7F5F0]/60 text-sm leading-relaxed">{d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. AREA GUIDES (Single Corrected Block) */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#C6A15B] font-bold block mb-2">Market Insights</span>
          <h2 className="font-serif text-4xl text-[#142D4E]">Nairobi Area Guides</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: 'Westlands Property Guide', desc: 'The #1 rental market for executives and expatriates.', img: 'https://images.unsplash.com/photo-1512917774080-9990f2a64389?w=600', link: '/guides/westlands' },
            { title: 'Karen & Runda Luxury Guide', desc: 'Space, privacy, and prestige for family living.', img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600', link: '/guides/karen' },
            { title: 'Kilimani Investment Guide', desc: 'High-yield apartments and off-plan opportunities.', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600', link: '/guides/kilimani' },
          ].map((guide) => (
            <Link to={guide.link} key={guide.title} className="group flex items-center gap-6 p-4 rounded-xl hover:bg-[#F7F5F0] transition-colors border border-transparent hover:border-[#142D4E]/5">
              <img src={guide.img} alt={guide.title} className="w-24 h-24 object-cover rounded-lg grayscale group-hover:grayscale-0 transition-all duration-500" />
              <div>
                <h3 className="font-serif text-xl text-[#142D4E] group-hover:text-[#C6A15B] transition-colors">{guide.title}</h3>
                <p className="text-sm text-[#142D4E]/60 mt-1">{guide.desc}</p>
                <span className="text-xs text-[#C6A15B] font-bold uppercase tracking-widest mt-3 inline-block">Read Guide →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* LOCATIONS */}
      <section className="bg-[#F7F5F0] border-y border-[#142D4E]/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row">
          <div className="w-full md:w-1/2 h-[400px] md:h-auto relative overflow-hidden">
            <motion.img
              key={a.img} src={a.img} alt={a.name}
              initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#142D4E]/80 to-transparent flex flex-col justify-end p-10">
              <h3 className="font-serif text-4xl text-white">{a.name}</h3>
              <p className="text-white/80 mt-2 max-w-sm">{a.desc}</p>
              <Link to="/properties" className="text-[#C6A15B] mt-4 text-sm font-semibold hover:underline">
                Explore {a.name} Properties →
              </Link>
            </div>
          </div>
          <div className="w-full md:w-1/2 p-10 md:p-16 flex flex-col justify-center bg-white">
            <h2 className="font-serif text-3xl text-[#142D4E] mb-8">Prime Locations.</h2>
            <ul className="space-y-4">
              {locs.map((l, i) => (
                <li key={l.name}
                  onMouseEnter={() => setActive(i)} onClick={() => setActive(i)}
                  className={`cursor-pointer flex items-center justify-between border-b border-[#142D4E]/5 pb-4 group transition-all
                    ${active === i ? 'text-[#C6A15B]' : 'text-[#142D4E]/60 hover:text-[#142D4E]'}`}>
                  <span className="font-serif text-2xl">{l.name}</span>
                  <span className={`text-sm transition-transform ${active === i ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'}`}>→</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* DIASPORA GLOBE */}
      <section className="bg-[#0A1628] text-[#F7F5F0] py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#C6A15B] font-bold block mb-4">Global Reach</span>
            <h2 className="font-serif text-4xl md:text-5xl mb-6 leading-tight">
              Invest from Anywhere.<br />
              <span className="text-[#C6A15B] italic">Own in Kenya.</span>
            </h2>
            <p className="text-[#F7F5F0]/60 mb-8 text-lg font-light leading-relaxed">
              We help Kenyans living abroad buy and invest in properties back home with confidence, transparency, and peace of mind. From virtual tours to legal verification, we bridge the gap between the diaspora and the Kenyan market.
            </p>
            <Button3D to="/investment" variant="gold" size="md">
              Explore Diaspora Services
            </Button3D>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-[#C6A15B]/10 blur-[120px] rounded-full" />
            <DiasporaGlobe />
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl text-[#142D4E]">Client Experiences</h2>
          <p className="text-[#142D4E]/60 mt-4 max-w-xl mx-auto">The trust of our clients is the foundation of our business.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="relative bg-white p-8 rounded-2xl shadow-[0_10px_40px_-10px_rgba(20,45,78,0.05)] border border-[#142D4E]/5"
            >
              <div className="absolute top-6 right-8 text-6xl font-serif text-[#C6A15B]/10 leading-none">"</div>
              <div className="flex items-center gap-4 mb-6">
                <img src={r.img} className="w-14 h-14 rounded-full object-cover grayscale hover:grayscale-0 transition-all duration-300" alt={r.name}/>
                <div>
                  <p className="font-semibold text-[#142D4E]">{r.name}</p>
                  <p className="text-[10px] uppercase tracking-widest text-[#C6A15B] mt-1">{r.role}</p>
                </div>
              </div>
              <p className="text-[#142D4E]/70 leading-relaxed font-light italic">"{r.text}"</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. FOUNDER / TEAM SECTION */}
      <section className="bg-[#F7F5F0] py-24 border-t border-[#142D4E]/5">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute inset-0 bg-[#C6A15B] translate-x-4 translate-y-4 rounded-2xl" />
            <img 
              src={faithImg} 
              alt="Founder" 
              className="relative z-10 w-full h-[400px] object-cover object-top rounded-2xl grayscale"
            />
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#C6A15B] font-bold block mb-4">The Principal</span>
            <h2 className="font-serif text-4xl text-[#142D4E] mb-6">Meet the vision behind F&A.</h2>
            <p className="text-[#142D4E]/70 leading-relaxed mb-6">
              F&A Real Estate was founded on a simple principle: that luxury property transactions should be built on trust, discretion, and senior-level expertise. 
            </p>
            <p className="text-[#142D4E]/70 leading-relaxed mb-8">
              With over a decade of experience navigating the Kenyan market, we have brokered record-breaking sales and secured off-market gems for titans of industry, celebrities, and diaspora investors.
            </p>
            <Link to="/about" className="text-[#C6A15B] border-b border-[#C6A15B] pb-1 w-fit text-sm font-semibold hover:text-[#142D4E] hover:border-[#142D4E] transition-colors">
              Read Our Full Story
            </Link>
          </div>
        </div>
      </section>

      {/* 5. VIP NEWSLETTER */}
      <section className="bg-[#142D4E] text-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2">
          <div className="p-12 md:p-20 flex flex-col justify-center">
            <h2 className="font-serif text-4xl mb-6">Building Dreams.<br/>Creating Value.</h2>
            <p className="text-white/60 mb-8 font-light leading-relaxed">
              F&A Real Estate is a trusted real estate company dedicated to helping clients make informed and confident property decisions. 
            </p>
            <Link to="/about" className="text-[#C6A15B] border-b border-[#C6A15B] pb-1 w-fit text-sm font-semibold hover:text-white hover:border-white transition-colors">
              Learn About Our Story
            </Link>
          </div>
          <div className="p-12 md:p-20 bg-[#0A1628] flex flex-col justify-center">
            <h3 className="font-serif text-2xl mb-2 flex items-center gap-2">
              <svg className="w-4 h-4 text-[#C6A15B]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
              The Private List
            </h3>
            <p className="text-white/50 text-sm mb-6">Receive off-market listings and market insights directly to your inbox. Strictly confidential.</p>
            <form 
  ref={newsletterRef}
  onSubmit={async (e) => {
    e.preventDefault()
    const form = newsletterRef.current
    if (!form) return
    const emailInput = form.elements.namedItem('email') as HTMLInputElement
    const email = emailInput.value
    if (!email) return
    const { error } = await supabase.from('subscribers').insert([{ email }])
    if (error) {
      if (error.code === '23505') {
        alert('This email is already on our Private List.')
      } else {
        alert('Something went wrong. Please try again.')
        console.error(error)
      }
    } else {
      alert('Thank you! You have been added to the Private List.')
      form.reset()
    }
  }} 
  className="flex flex-col gap-4"
>
  <input 
    type="email" 
    name="email"
    required
    placeholder="Your email address" 
    className="bg-transparent border-b border-white/20 p-3 focus:outline-none focus:border-[#C6A15B] transition-colors text-white placeholder:text-white/30"
  />
  <button 
    type="submit"
    className="bg-[#C6A15B] hover:bg-white text-[#142D4E] font-bold px-6 py-3 transition-colors mt-2"
  >
    Request Access
  </button>
</form>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 text-center px-6">
        <h2 className="font-serif text-4xl md:text-5xl text-[#142D4E] mb-6">Let's Find Your Next Property.</h2>
        <p className="text-[#142D4E]/60 max-w-xl mx-auto mb-10 text-lg font-light">
          Whether you're buying, selling, renting or investing, our senior team is ready to assist you.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Button3D to="/contact" variant="gold" size="lg">Book a Consultation</Button3D>
          <Button3D href="https://wa.me/254764675431?text=Hello%20F%26A%20Real%20Estate%2C%20I%20would%20like%20to%20enquire%20about%20a%20property." variant="gold" size="lg">Chat on WhatsApp</Button3D>
        </div>
      </section>

      {/* 6. MOBILE STICKY QUICK ACTIONS */}
      <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden flex h-16 shadow-[0_-10px_30px_rgba(0,0,0,0.1)]">
        <a href="tel:+254764675431" className="flex-1 bg-[#142D4E] text-white flex items-center justify-center gap-2 text-xs uppercase tracking-widest font-bold">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
          Call Us
        </a>
        <Link to="/properties" className="flex-1 bg-[#C6A15B] text-[#142D4E] flex items-center justify-center gap-2 text-xs uppercase tracking-widest font-bold">
          View Properties
        </Link>
      </div>
      <div className="h-16 md:hidden" />
    </MainLayout>
  )
}