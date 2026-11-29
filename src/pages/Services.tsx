import MainLayout from '../layouts/MainLayout'
import SEO from '../components/SEO'

import { motion } from 'framer-motion'
import Button3D from '../components/Button3D'

const services = [
  {
    title: 'Property Buying & Selling',
    desc: 'We help clients discover suitable properties and complete transactions with absolute confidence. From private viewings to final handover, our senior advisors handle every detail.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    )
  },
  {
    title: 'Property Consultancy & Advisory',
    desc: 'Navigate the complexities of the Kenyan real estate market with senior-level advisory. We provide unbiased market insights, valuation reports, and strategic advice.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    )
  },
  {
    title: 'Property Management',
    desc: 'Comprehensive management solutions for property owners. We handle tenant vetting, rent collection, maintenance, and legal compliance so you can invest passively.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    )
  },
  {
    title: 'Rentals & Leasing',
    desc: 'Connecting owners with high-quality tenants and helping tenants find their dream homes. We streamline the leasing process with rigorous background checks.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
      </svg>
    )
  },
  {
    title: 'Diaspora Property Investment',
    desc: 'Our dedicated diaspora desk helps Kenyans abroad invest back home safely. From virtual tours and video walkthroughs to legal verification and family representation.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  },
  {
    title: 'Real Estate Investment Guidance',
    desc: 'We identify suitable off-market opportunities and high-yield assets tailored to your financial goals. We assess risk, projected ROI, and long-term capital appreciation.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    )
  }
]

const processSteps = [
  { step: '01', title: 'Consultation', desc: 'We listen to your goals, whether you are buying a family home or building a commercial portfolio.' },
  { step: '02', title: 'Curated Search', desc: 'We leverage our network to find on-market and off-market properties that match your criteria.' },
  { step: '03', title: 'Due Diligence', desc: 'We conduct rigorous legal, structural, and market checks to protect your investment.' },
  { step: '04', title: 'Seamless Handover', desc: 'We manage the negotiation, paperwork, and final transaction with absolute discretion.' }
]

export default function Services() {
  return (
    <MainLayout>
      <SEO title="Real Estate Services in Kenya | F&A Real Estate" description="Property buying, selling, rentals, management, advisory and diaspora investment services. Senior-level guidance at every step." path="/services" />
      {/* PREMIUM HEADER BANNER */}
      <div className="bg-[#0A1628] py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600')] bg-cover bg-center opacity-10" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#C6A15B] font-bold block mb-4">Our Expertise</span>
          <h1 className="font-serif text-5xl md:text-6xl text-[#F7F5F0] mb-6 leading-tight">Complete Real Estate Solutions.</h1>
          <p className="text-[#F7F5F0]/60 text-lg font-light leading-relaxed max-w-2xl mx-auto">
            Every step of your property journey, handled with professionalism, discretion, and senior-level care.
          </p>
        </div>
      </div>

      {/* SERVICES GRID */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="bg-white p-8 rounded-2xl border border-[#142D4E]/5 shadow-[0_10px_40px_-10px_rgba(20,45,78,0.05)] hover:shadow-[0_20px_50px_-10px_rgba(198,161,91,0.15)] hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-xl bg-[#F7F5F0] flex items-center justify-center text-[#C6A15B] mb-6 group-hover:bg-[#C6A15B] group-hover:text-[#F7F5F0] transition-colors duration-300">
                {service.icon}
              </div>
              <h3 className="font-serif text-xl text-[#142D4E] mb-3">{service.title}</h3>
              <p className="text-sm text-[#142D4E]/60 leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS (PROCESS) */}
      <section className="bg-[#F7F5F0] py-24 border-y border-[#142D4E]/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#C6A15B] font-bold block mb-2">Our Process</span>
            <h2 className="font-serif text-4xl text-[#142D4E]">How We Work.</h2>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            {processSteps.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative"
              >
                {/* Connecting Line (hidden on mobile) */}
                {i !== processSteps.length - 1 && (
                  <div className="hidden md:block absolute top-6 left-12 w-full h-[1px] bg-[#142D4E]/10" />
                )}
                
                <div className="w-12 h-12 rounded-full bg-[#142D4E] text-[#F7F5F0] flex items-center justify-center font-serif text-xl mb-6 relative z-10">
                  {step.step}
                </div>
                <h3 className="font-serif text-xl text-[#142D4E] mb-2">{step.title}</h3>
                <p className="text-sm text-[#142D4E]/60 leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* DIASPORA CALLOUT */}
      <section className="bg-[#142D4E] py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#C6A15B] font-bold block mb-4">Global Reach</span>
            <h2 className="font-serif text-4xl md:text-5xl text-[#F7F5F0] mb-6 leading-tight">
              Invest from Anywhere.<br />
              <span className="text-[#C6A15B] italic">Own in Kenya.</span>
            </h2>
            <p className="text-[#F7F5F0]/60 mb-8 text-lg font-light leading-relaxed">
              We act as your eyes and hands on the ground. From virtual property tours to legal due diligence, F&A bridges the gap between the diaspora and the Kenyan market.
            </p>
            <Button3D to="/investment" variant="gold" size="md">
              Explore Diaspora Services
            </Button3D>
          </div>
          <div className="relative h-[300px] md:h-[400px] rounded-2xl overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=800" 
              alt="Global Investment" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute inset-0 border border-[#C6A15B]/20 rounded-2xl pointer-events-none" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 text-center px-6">
        <h2 className="font-serif text-4xl md:text-5xl text-[#142D4E] mb-6">Let's Discuss Your Goals.</h2>
        <p className="text-[#142D4E]/60 max-w-xl mx-auto mb-10 text-lg font-light">
          Whether you are buying, selling, renting, or investing, our senior team is ready to assist you.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Button3D to="/contact" variant="gold" size="lg">Book a Consultation</Button3D>
          <Button3D href="https://wa.me/254764675431?text=Hello%20F%26A%20Real%20Estate%2C%20I%20would%20like%20to%20enquire%20about%20a%20property." variant="gold" size="lg">Chat on WhatsApp</Button3D>
        </div>
      </section>
    </MainLayout>
  )
}