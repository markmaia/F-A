import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

interface PropertyCard3DProps {
  property: {
    title: string; loc: string; price: string; img: string;
    beds: number; baths: number; size: string; tag: string; slug?: string;
  }
}

export default function PropertyCard3D({ property }: PropertyCard3DProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [rot, setRot] = useState({ x: 0, y: 0 })
  const [fav, setFav] = useState(false)

  const handleMove = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    setRot({ x: -py * 8, y: px * 8 })
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setRot({ x: 0, y: 0 })}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
      style={{
        rotateX: rot.x, rotateY: rot.y,
        transformStyle: 'preserve-3d',
        perspective: 1000,
      }}
      className="bg-[#F7F5F0] rounded-xl overflow-hidden shadow-lg hover:shadow-2xl
        transition-shadow duration-300 relative group border border-transparent hover:border-[#C6A15B]/40"
    >
      <div className="relative overflow-hidden">
        <motion.img
          src={property.img}
          alt={property.title}
          className="w-full h-64 object-cover"
          style={{ transform: 'translateZ(20px)' }}
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.5 }}
        />
        <span className="absolute top-4 left-4 bg-[#142D4E] text-[#F7F5F0] text-xs px-3 py-1 rounded">
          {property.tag}
        </span>
        <button
          onClick={(e) => { e.preventDefault(); setFav(!fav) }}
          aria-label="Favourite"
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 backdrop-blur
            flex items-center justify-center shadow-md hover:scale-110 transition-transform z-20"
        >
          <svg viewBox="0 0 24 24" className={`w-5 h-5 ${fav ? 'fill-[#C6A15B]' : 'fill-none'} stroke-[#C6A15B] stroke-2`}>
            <path d="M12 21s-7-4.5-9.5-8.5C.5 8.5 3 5 6.5 5 8.5 5 10 6 12 8c2-2 3.5-3 5.5-3C21 5 23.5 8.5 21.5 12.5 19 16.5 12 21 12 21z" />
          </svg>
        </button>
      </div>

      <div className="p-5" style={{ transform: 'translateZ(10px)' }}>
        <h3 className="font-serif text-xl text-[#142D4E]">{property.title}</h3>
        <p className="text-sm text-[#142D4E]/60">{property.loc}</p>
        <p className="text-[#C6A15B] font-semibold mt-2">{property.price}</p>
        <div className="flex gap-4 text-xs text-[#142D4E]/60 mt-3">
          <span>{property.beds} Beds</span>
          <span>{property.baths} Baths</span>
          <span>{property.size}</span>
        </div>
        
        {/* FIXED: Now it links to the actual property slug */}
        <Link 
          to={`/properties/${property.slug}`}
          className="text-[#C6A15B] text-sm mt-4 inline-block hover:underline font-medium relative z-20"
        >
          View Property →
        </Link>
      </div>
    </motion.div>
  )
}