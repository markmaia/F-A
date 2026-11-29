import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const heroWords = ['Find', 'a', 'Place', 'to', 'Call', 'Home.']

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-[#0A1628]">
      {/* Cinematic Hero Image */}
      <motion.img
        src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2000&auto=format&fit=crop"
        alt="Luxury Villa"
        className="absolute inset-0 w-full h-full object-cover"
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2.5, ease: 'easeOut' }}
      />

      {/* Deep Navy Overlay for Contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A1628]/70 via-[#0A1628]/40 to-[#0A1628]/90" />

      {/* Content positioned below the nav */}
      <div className="relative z-10 h-full max-w-7xl mx-auto px-6 flex flex-col justify-center items-center text-center pt-24">
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-[#F7F5F0] leading-tight flex flex-wrap justify-center gap-x-4 gap-y-2">
          {heroWords.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + (i * 0.1), duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className={`inline-block ${word === 'Home.' ? 'text-[#C6A15B] italic' : ''}`}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="mt-8 text-[#F7F5F0]/80 max-w-2xl text-lg md:text-xl font-light leading-relaxed"
        >
          Discover exceptional properties, trusted investment opportunities and complete real estate solutions with F&A Real Estate.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.8 }}
          className="mt-12 flex flex-col sm:flex-row gap-6"
        >
          <Link
            to="/properties"
            className="bg-[#C6A15B] text-[#0A1628] px-8 py-4 text-xs uppercase tracking-[0.15em] font-bold
              hover:bg-white hover:-translate-y-1 transition-all duration-300 shadow-[0_10px_30px_rgba(198,161,91,0.3)]"
          >
            Explore Properties
          </Link>
          <Link
            to="/services"
            className="border border-[#F7F5F0]/30 text-[#F7F5F0] px-8 py-4 text-xs uppercase tracking-[0.15em] font-bold
              hover:border-[#F7F5F0] hover:bg-[#F7F5F0]/10 hover:-translate-y-1 transition-all duration-300"
          >
            Discover Our Services
          </Link>
        </motion.div>
      </div>
    </section>
  )
}