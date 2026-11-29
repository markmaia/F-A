import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const nav = [
  { label: 'Home', to: '/' },
  { label: 'Properties', to: '/properties' },
  { label: 'Services', to: '/services' },
  { label: 'About Us', to: '/about' },
  { label: 'Investment Guide', to: '/investment' },
  { label: 'Testimonials', to: '/#testimonials' },
  { label: 'Contact', to: '/contact' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const loc = useLocation()
  return (
    <header className="sticky top-0 z-50 bg-ivory/90 backdrop-blur border-b border-navy/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="font-serif text-2xl text-navy tracking-wide">F&A <span className="text-gold">&</span> Real Estate</Link>
        <nav className="hidden md:flex gap-8 items-center">
          {nav.map(n => (
            <Link key={n.label} to={n.to} className={`text-sm tracking-wide ${loc.pathname===n.to?'text-gold':'text-navy'} hover:text-gold transition-colors`}>{n.label}</Link>
          ))}
          <Link to="/contact" className="ml-4 bg-navy text-white px-5 py-2 text-sm hover:bg-gold hover:text-navy transition-all shadow-[0_4px_0_#0d1f36] hover:shadow-[0_2px_0_#a8843a] hover:translate-y-[2px]">Book a Viewing</Link>
        </nav>
        <button className="md:hidden text-navy" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
      </div>
      {open && (
        <div className="md:hidden bg-ivory px-6 pb-4 flex flex-col gap-3">
          {nav.map(n=>(<Link key={n.label} to={n.to} onClick={()=>setOpen(false)} className="text-navy">{n.label}</Link>))}
          <Link to="/contact" onClick={()=>setOpen(false)} className="bg-navy text-ivory px-5 py-2 text-center">Book a Viewing</Link>
        </div>
      )}
    </header>
  )
}
