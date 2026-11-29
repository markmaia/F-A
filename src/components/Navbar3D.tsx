import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import logo from '../assets/f&A.png'

const links = [
  { 
    name: 'HOME', 
    to: '/',
    icon: <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  },
  { 
    name: 'PROPERTIES', 
    to: '/properties',
    icon: <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />,
    dropdown: [
      { name: 'Luxury Villas', to: '/properties/villas' },
      { name: 'Modern Apartments', to: '/properties/apartments' },
      { name: 'Commercial Spaces', to: '/properties/commercial' }
    ]
  },
  { 
    name: 'SERVICES', 
    to: '/services',
    icon: <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
  },
  { 
    name: 'ABOUT US', 
    to: '/about',
    icon: <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  },
  { 
    name: 'INVESTMENT', 
    to: '/investment',
    icon: <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  },
  { 
    name: 'BLOG', 
    to: '/blog',
    icon: <path strokeLinecap='round' strokeLinejoin='round' d='M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z' />,
  },
  { 
    name: 'CONTACT', 
    to: '/contact',
    icon: <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  },
]

export default function Navbar3D() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <style>{`
        @keyframes spin-border {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .animate-gold-border {
          animation: spin-border 10s linear infinite;
          @media (prefers-reduced-motion: reduce) {
            animation: none;
            background: #C6A15B !important;
          }
        }
      `}</style>
      
      <div
        className="fixed left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-6xl transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{ 
          top: scrolled ? '16px' : '32px',
          filter: 'drop-shadow(0px 15px 25px rgba(0, 0, 0, 0.5)) drop-shadow(0px 5px 15px rgba(198, 161, 91, 0.1))' 
        }}
      >
        <motion.nav
          initial={{ y: -80, opacity: 0, scale: 0.95 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="relative rounded-full p-[1px] overflow-visible" 
        >
          {/* Animated Metallic Gold Border Container */}
          <div className="absolute inset-0 rounded-full overflow-hidden z-0">
            <div 
              className="absolute inset-[-100%] animate-gold-border"
              style={{
                background: 'conic-gradient(from 0deg, transparent 0%, #C6A15B 15%, #F7F5F0 20%, #C6A15B 25%, transparent 40%, transparent 100%)'
              }}
            />
            {/* Static Gold Base Border */}
            <div className="absolute inset-0 rounded-full border border-[#C6A15B]/40 pointer-events-none" />
          </div>

          {/* Deep Navy Glass Core */}
          <div className={`relative z-10 flex items-center justify-between rounded-full bg-[#0A1628]/90 backdrop-blur-2xl transition-all duration-500
            ${scrolled ? 'px-6 py-2.5' : 'px-8 py-3.5'}`}>
            
            {/* Logo */}
            <Link to="/" className="z-10 shrink-0">
              <img src={logo} alt="F&A Real Estate" className="h-8 w-auto" />
            </Link>

            {/* Desktop Links */}
            <ul className="hidden lg:flex items-center gap-6 xl:gap-8 z-10">
              {links.map((l, i) => {
                const active = pathname === l.to || (l.dropdown && pathname.includes(l.to))
                return (
                  <motion.li 
                    key={l.to}
                    className="relative group"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + (i * 0.1), duration: 0.5 }}
                  >
                    <Link
                      to={l.to}
                      className={`group relative flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] font-semibold transition-colors duration-300 py-2
                        ${active ? 'text-[#C6A15B]' : 'text-[#F7F5F0]/70 hover:text-[#C6A15B]'}`}
                    >
                      {/* SVG Icon */}
                      <svg 
                        className="w-3.5 h-3.5 opacity-70 group-hover:opacity-100 transition-opacity" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24" 
                        strokeWidth="2"
                      >
                        {l.icon}
                      </svg>
                      
                      <span>{l.name}</span>

                      {/* Active Indicator Dot */}
                      {active && (
                        <motion.div
                          layoutId="activeDot"
                          className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#C6A15B] shadow-[0_0_8px_#C6A15B]"
                        />
                      )}
                    </Link>

                    {/* Dropdown Menu */}
                    {l.dropdown && (
                      <div className="absolute top-full left-1/2 -translate-x-1/2 pt-6 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform group-hover:translate-y-0 translate-y-2">
                        <div className="bg-[#0A1628]/95 backdrop-blur-3xl border border-[#C6A15B]/20 rounded-2xl p-2 min-w-[200px] shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                          {l.dropdown.map((d) => (
                            <Link 
                              key={d.name} 
                              to={d.to} 
                              className="block px-4 py-3 text-[10px] uppercase tracking-widest text-[#F7F5F0]/70 hover:text-[#C6A15B] hover:bg-white/5 rounded-xl transition-colors"
                            >
                              {d.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.li>
                )
              })}
            </ul>

            {/* Enquire CTA */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1, duration: 0.5 }}
              className="hidden lg:block z-10 shrink-0"
            >
              <Link
                to="/contact"
                className="inline-flex items-center justify-center
                  bg-[#F7F5F0] text-[#142D4E] text-[10px] uppercase tracking-[0.15em] font-bold
                  px-6 py-2.5 rounded-full
                  hover:bg-white hover:-translate-y-0.5 active:translate-y-0 active:scale-95
                  transition-all duration-300 shadow-[0_4px_15px_rgba(255,255,255,0.15)] hover:shadow-[0_6px_20px_rgba(255,255,255,0.25)]"
              >
                Enquire
              </Link>
            </motion.div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden relative z-10 text-[#F7F5F0] p-2"
              aria-label="Toggle Menu"
            >
              <div className="w-6 space-y-1.5 flex flex-col items-end">
                <motion.span animate={{ width: '100%', rotate: open ? 45 : 0, y: open ? 8 : 0 }} className="block h-[1.5px] bg-current origin-center" />
                <motion.span animate={{ opacity: open ? 0 : 1, width: open ? '100%' : '60%' }} className="block h-[1.5px] bg-current" />
                <motion.span animate={{ width: '100%', rotate: open ? -45 : 0, y: open ? -8 : 0 }} className="block h-[1.5px] bg-current origin-center" />
              </div>
            </button>
          </div>
        </motion.nav>
      </div>

      {/* Mobile Fullscreen Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            animate={{ opacity: 1, backdropFilter: 'blur(20px)' }}
            exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            className="fixed inset-0 z-40 bg-[#0A1628]/95 flex flex-col items-center justify-center gap-6 lg:hidden"
          >
            {links.map((l) => (
              <div key={l.to} className="flex flex-col items-center gap-4">
                <Link
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-3 text-lg tracking-[0.2em] font-serif uppercase transition-colors
                    ${pathname === l.to ? 'text-[#C6A15B]' : 'text-[#F7F5F0]/80 hover:text-[#F7F5F0]'}`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                    {l.icon}
                  </svg>
                  {l.name}
                </Link>
                
                {/* Mobile Dropdown Links */}
                {l.dropdown && (
                  <div className="flex flex-col items-center gap-2">
                    {l.dropdown.map(d => (
                      <Link 
                        key={d.name} 
                        to={d.to} 
                        onClick={() => setOpen(false)}
                        className="text-xs uppercase tracking-widest text-[#C6A15B]/70 hover:text-[#C6A15B]"
                      >
                        {d.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-8 bg-[#F7F5F0] text-[#142D4E] text-xs uppercase tracking-widest font-bold px-10 py-4 rounded-full"
            >
              Enquire
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}