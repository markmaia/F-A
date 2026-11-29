import MainLayout from '../layouts/MainLayout'
import SEO from '../components/SEO'
import faithImg from '../assets/faith.jpeg'
import { motion } from 'framer-motion'
import Button3D from '../components/Button3D'

export default function About() {
  return (
    <MainLayout>
      <SEO title="About F&A Real Estate | Trusted Property Partner in Kenya" description="Meet the team behind F&A Real Estate. Founded by Faith Maina, we provide trusted property advisory, sales, rentals and investment guidance across Kenya." path="/about" />
      {/* PREMIUM HEADER BANNER */}
      <div className="bg-[#0A1628] py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/src/assets/faith.jpeg')] bg-cover bg-center opacity-10" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#C6A15B] font-bold block mb-4">Our Story</span>
          <h1 className="font-serif text-5xl md:text-6xl text-[#F7F5F0] mb-6 leading-tight">Building Dreams.<br/>Creating Value.</h1>
          <p className="text-[#F7F5F0]/60 text-lg font-light leading-relaxed max-w-2xl mx-auto">
            F&A Real Estate is a trusted real estate company dedicated to helping clients make informed and confident property decisions.
          </p>
        </div>
      </div>

      {/* MEET THE FOUNDER (Continuation from Homepage) */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Founder Image */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-[#C6A15B] translate-x-4 translate-y-4 rounded-2xl" />
            <img 
              src={faithImg} 
              alt="Faith Maina - Founder" 
              className="relative z-10 w-full h-[600px] object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-700"
            />
            {/* Signature Style Overlay */}
            <div className="absolute bottom-8 left-8 z-20 bg-white/90 backdrop-blur-sm px-6 py-4 rounded-xl shadow-xl">
              <p className="font-serif text-2xl text-[#142D4E]">Faith Maina</p>
              <p className="text-[10px] uppercase tracking-widest text-[#C6A15B] font-bold mt-1">Founder & Principal</p>
            </div>
          </motion.div>

          {/* Founder Letter */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
          >
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#C6A15B] font-bold block mb-4">The Founder's Letter</span>
            <h2 className="font-serif text-4xl text-[#142D4E] mb-8 leading-tight">
              "Real estate is not just about property. It's about the life you build within it."
            </h2>
            
            <div className="space-y-6 text-[#142D4E]/70 leading-relaxed font-light">
              <p>
                When I founded F&A Real Estate, I saw an industry that was often transactional, opaque, and overwhelming for buyers. I wanted to build something different-a firm that operates on the principles of <strong className="text-[#142D4E] font-semibold">trust, discretion, and senior-level expertise.</strong>
              </p>
              <p>
                Over the past decade, we have had the privilege of helping families find their forever homes, guiding titans of industry toward strategic investments, and acting as the trusted eyes and hands on the ground for Kenyans in the diaspora.
              </p>
              <p>
                We do not just sell houses. We curate lifestyles, protect capital, and build lasting legacies. Whether you are looking for a private villa in Karen, a high-yield apartment in Kilimani, or a commercial asset in Westlands, my team and I are dedicated to ensuring your journey is seamless.
              </p>
            </div>

            <div className="mt-10 flex items-center gap-4">
              <Button3D to="/contact" variant="gold" size="md">Connect with Faith</Button3D>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="mission-vision" className="bg-[#0A1628] py-24 text-[#F7F5F0]">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          <div>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#C6A15B] font-bold block mb-4">Our Mission</span>
            <h2 className="font-serif text-3xl mb-4">To make property ownership and investment easier, safer, and more accessible.</h2>
            <p className="text-[#F7F5F0]/70 leading-relaxed">By providing reliable real estate services, professional guidance, and trusted property solutions, we ensure every client feels confident in their decisions.</p>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#C6A15B] font-bold block mb-4">Our Vision</span>
            <h2 className="font-serif text-3xl mb-4">To become a leading and trusted real estate brand.</h2>
            <p className="text-[#F7F5F0]/70 leading-relaxed">Known for integrity, professionalism, transparency, and excellence in property investment and management across Kenya.</p>
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="bg-[#F7F5F0] py-24 border-y border-[#142D4E]/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#C6A15B] font-bold block mb-2">Our Foundation</span>
            <h2 className="font-serif text-4xl text-[#142D4E]">The F&A Philosophy.</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { num: '01', title: 'Uncompromising Integrity', desc: 'We operate with complete transparency. Every document is vetted, every title verified, and every client protected.' },
              { num: '02', title: 'Senior-Level Advisory', desc: 'You will never be passed to a junior agent. Every client works directly with our principal advisors.' },
              { num: '03', title: 'Global Perspective', desc: 'Our dedicated diaspora desk bridges the gap between international clients and the Kenyan market.' }
            ].map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="group"
              >
                <div className="w-full h-[1px] bg-[#142D4E]/10 relative mb-6">
                  <div className="absolute top-0 left-0 h-full w-0 bg-[#C6A15B] transition-all duration-500 group-hover:w-full" />
                </div>
                <span className="text-[#C6A15B] font-serif text-xl italic">{value.num}.</span>
                <h3 className="font-serif text-2xl text-[#142D4E] mt-2 mb-4">{value.title}</h3>
                <p className="text-[#142D4E]/60 leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS / TRACK RECORD */}
      <section className="bg-[#142D4E] py-20 text-[#F7F5F0]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <h3 className="font-serif text-4xl md:text-5xl text-[#C6A15B] mb-2">KSh 2.5B+</h3>
            <p className="text-[10px] uppercase tracking-widest text-[#F7F5F0]/60 font-bold">Property Sold</p>
          </div>
          <div>
            <h3 className="font-serif text-4xl md:text-5xl text-[#C6A15B] mb-2">150+</h3>
            <p className="text-[10px] uppercase tracking-widest text-[#F7F5F0]/60 font-bold">Happy Clients</p>
          </div>
          <div>
            <h3 className="font-serif text-4xl md:text-5xl text-[#C6A15B] mb-2">5</h3>
            <p className="text-[10px] uppercase tracking-widest text-[#F7F5F0]/60 font-bold">Years Expertise</p>
          </div>
          <div>
            <h3 className="font-serif text-4xl md:text-5xl text-[#C6A15B] mb-2">6</h3>
            <p className="text-[10px] uppercase tracking-widest text-[#F7F5F0]/60 font-bold">Prime Locations</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 text-center px-6">
        <h2 className="font-serif text-4xl md:text-5xl text-[#142D4E] mb-6">Experience the F&A Difference.</h2>
        <p className="text-[#142D4E]/60 max-w-xl mx-auto mb-10 text-lg font-light">
          Whether you are buying, selling, renting, or investing, we invite you to experience real estate advisory done right.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Button3D to="/contact" variant="gold" size="lg">Book a Consultation</Button3D>
          <Button3D to="/properties" variant="outline" size="lg">View Our Portfolio</Button3D>
        </div>
      </section>
    </MainLayout>
  )
}