import MainLayout from '../layouts/MainLayout'
import SEO from '../components/SEO'
import { motion } from 'framer-motion'
import Button3D from '../components/Button3D'
import DiasporaGlobe from '../components/DiasporaGlobe'

const benefits = [
  { title: 'High Rental Yield', desc: 'Prime areas like Kilimani and Westlands offer some of the strongest rental returns in East Africa, driven by a growing professional workforce and expatriate demand.' },
  { title: 'Capital Appreciation', desc: 'Scarcity of land in prime neighbourhoods, ongoing infrastructure development, and a resilient economy support long-term property value growth.' },
  { title: 'Currency Hedge', desc: 'Real estate serves as a tangible asset that protects your capital against inflation and currency fluctuations.' },
  { title: 'Tangible Legacy', desc: 'Unlike volatile stocks, property provides a physical, enduring asset that can be passed down through generations.' }
]

const steps = [
  { step: '01', title: 'Discovery & Strategy', desc: 'We understand your investment goals, risk appetite, and target budget during a private virtual consultation.' },
  { step: '02', title: 'Curated Shortlist', desc: 'We present a shortlist of vetted, high-yield properties, including off-market gems not available to the public.' },
  { step: '03', title: 'Virtual Viewings', desc: 'We conduct live video walkthroughs, showing you the property, the neighborhood, and the construction quality.' },
  { step: '04', title: 'Legal Due Diligence', desc: 'Our independent legal partners verify the title deed, land registry status, and all developer approvals.' },
  { step: '05', title: 'Secure Transaction', desc: 'We guide you through the payment process, whether you are paying via a local bank, international wire, or diaspora mortgage.' },
  { step: '06', title: 'Post-Purchase Care', desc: 'We offer ongoing property management, tenant sourcing, and rent collection so you can invest completely passively.' }
]

export default function Investment() {
  return (
    <MainLayout>
      <SEO title="Buy Property in Kenya from Abroad | F&A Real Estate" description="Kenyans in the diaspora can buy property in Kenya with confidence. Virtual viewings, legal due diligence and secure transactions from F&A Real Estate." path="/investment" />
      {/* PREMIUM HERO WITH GLOBE */}
      <div className="bg-[#0A1628] py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#C6A15B] font-bold block mb-4">Diaspora Investment</span>
            <h1 className="font-serif text-5xl md:text-6xl text-[#F7F5F0] mb-6 leading-tight">
              Invest from Anywhere.<br />
              <span className="text-[#C6A15B] italic">Own in Kenya.</span>
            </h1>
            <p className="text-[#F7F5F0]/60 text-lg font-light leading-relaxed mb-8">
              Buying property back home from abroad shouldn't be a gamble. F&A acts as your eyes and hands on the ground, providing a secure, transparent path to owning premium Kenyan real estate.
            </p>
            <Button3D to="/contact" variant="gold" size="lg">Book an Investment Strategy Call</Button3D>
          </div>
          
          {/* Globe Container */}
          <div className="relative h-[400px] md:h-[500px]">
            <div className="absolute inset-0 bg-[#C6A15B]/10 blur-[120px] rounded-full" />
            <DiasporaGlobe />
          </div>
        </div>
      </div>

      {/* WHY INVEST IN KENYA */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#C6A15B] font-bold block mb-2">The Opportunity</span>
          <h2 className="font-serif text-4xl text-[#142D4E]">Why Invest in Kenya?</h2>
          <p className="text-[#142D4E]/60 mt-4 max-w-xl mx-auto">Kenya remains one of Africa's most dynamic real estate markets. Here is why smart money is moving into Nairobi's prime suburbs.</p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {benefits.map((benefit, i) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="bg-[#F7F5F0] p-8 rounded-2xl border border-[#142D4E]/5"
            >
              <h3 className="font-serif text-2xl text-[#142D4E] mb-3">{benefit.title}</h3>
              <p className="text-[#142D4E]/60 leading-relaxed font-light">{benefit.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* THE PROCESS */}
      <section className="bg-[#F7F5F0] py-24 border-y border-[#142D4E]/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#C6A15B] font-bold block mb-2">Our Framework</span>
            <h2 className="font-serif text-4xl text-[#142D4E]">The 6-Step Diaspora Process.</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-x-12 gap-y-16">
            {steps.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="relative"
              >
                <div className="text-[#C6A15B] font-serif text-4xl italic mb-4 opacity-50">{step.step}</div>
                <h3 className="font-serif text-xl text-[#142D4E] mb-3">{step.title}</h3>
                <p className="text-sm text-[#142D4E]/60 leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SAFEGUARDS / FAQ */}
      <section className="max-w-4xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl text-[#142D4E]">Buying from Abroad, Safely.</h2>
          <p className="text-[#142D4E]/60 mt-4">We take the risk out of remote transactions.</p>
        </div>

        <div className="space-y-6">
          {[
            { q: 'How do I verify the property if I am not in Kenya?', a: 'We provide a comprehensive due diligence pack including a land search from the Ministry of Lands, a copy of the title deed, and a video walkthrough. Our independent legal partners confirm everything before a single shilling changes hands.' },
            { q: 'Can I get a mortgage in Kenya as a diaspora buyer?', a: 'Yes. Several Kenyan banks (including Standard Chartered, Absa, and KCB) offer diaspora mortgage products. We connect you with the right banking partner and help you prepare the required documentation.' },
            { q: 'How do I pay for the property from the UK/US?', a: 'We have secure escrow arrangements with reputable Kenyan law firms. You will transfer funds directly into a designated client account, ensuring your money is protected until the transaction closes.' },
            { q: 'What if I need to sell the property later?', a: 'We offer a full resale service. Because we maintain a database of active buyers and investors, we can often sell properties off-market quickly and discreetly.' }
          ].map((faq, i) => (
            <motion.div
              key={faq.q}
              initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="border border-[#142D4E]/10 rounded-xl p-6 bg-white"
            >
              <h3 className="font-serif text-lg text-[#142D4E] mb-2">{faq.q}</h3>
              <p className="text-sm text-[#142D4E]/60 leading-relaxed">{faq.a}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#142D4E] py-24 text-center px-6">
        <h2 className="font-serif text-4xl md:text-5xl text-[#F7F5F0] mb-6">Start Your Kenyan Property Journey.</h2>
        <p className="text-[#F7F5F0]/60 max-w-xl mx-auto mb-10 text-lg font-light">
          Book a confidential, no-obligation call with our diaspora investment team today.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Button3D to="/contact" variant="gold" size="lg">Book a Consultation</Button3D>
          <Button3D href="https://wa.me/254764675431?text=Hello%20F%26A%20Real%20Estate%2C%20I%20would%20like%20to%20enquire%20about%20a%20property." variant="gold" size="lg">Chat on WhatsApp</Button3D>
        </div>
      </section>
    </MainLayout>
  )
}