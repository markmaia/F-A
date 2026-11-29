import { useParams, Link } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import Button3D from '../components/Button3D'

// The data for each guide
const guidesData: Record<string, any> = {
  'westlands': {
    title: 'Westlands Property Guide',
    subtitle: 'The #1 rental market for executives and expatriates.',
    heroImg: 'https://images.unsplash.com/photo-1611348524140-53c9a25263d1?w=1600',
    intro: 'Westlands is one of Nairobi’s strongest mixed-use property markets, popular with executives, expatriates, investors, and short-stay tenants. It offers access to major malls, offices, hotels, and restaurants.',
    sections: [
      { h: 'Why Invest in Westlands?', p: 'Westlands offers the highest rental yields in Nairobi due to corporate demand. Properties near Sarit Centre and Westgate Mall command premium rents.' },
      { h: 'Property Types', p: 'You will find high-end serviced apartments, modern penthouses, and commercial office spaces. It is less suited for family villas and more for urban professionals.' },
      { h: 'Average Prices', p: 'A 2-bedroom apartment ranges from KSh 15M to 25M. Rental yields typically sit between 8% and 12% per annum.' }
    ]
  },
  'karen': {
    title: 'Karen & Runda Luxury Guide',
    subtitle: 'Space, privacy, and prestige for family living.',
    heroImg: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600',
    intro: 'Karen and Runda are preferred by buyers seeking space, privacy, green surroundings, and high-end family living. These areas are stronger for villas, standalone homes, and gated communities.',
    sections: [
      { h: 'The Lifestyle', p: 'Known for its leafy suburbs, large plots, and international schools. This is the premier location for diplomatic residences and old-money families.' },
      { h: 'Property Types', p: 'Expect luxury 4-6 bedroom villas, sprawling mansions, and exclusive gated estates. Apartments are rare and highly sought after.' },
      { h: 'Average Prices', p: 'Villas start at KSh 50M and can exceed KSh 200M for prime properties in Runda or Karen.' }
    ]
  },
  'kilimani': {
    title: 'Kilimani Investment Guide',
    subtitle: 'High-yield apartments and off-plan opportunities.',
    heroImg: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600',
    intro: 'Kilimani remains a highly active apartment market because of its central location, access to shopping malls, schools, hospitals, and offices. It is suitable for first-time buyers and young professionals.',
    sections: [
      { h: 'Why Kilimani?', p: 'It is the epicenter of Nairobi’s apartment boom. With Yaya Centre and Adlife Plaza nearby, it is a hub for young professionals and short-stay rentals (Airbnb).' },
      { h: 'Property Types', p: 'Studios, 1-bedroom, and 2-bedroom apartments dominate. There is also a growing market for luxury 3-bedroom units and penthouses.' },
      { h: 'Average Prices', p: 'A 1-bedroom apartment starts around KSh 6M, while a luxury 3-bedroom can reach KSh 25M. Off-plan opportunities are abundant.' }
    ]
  }
}

export default function AreaGuide() {
  const { slug } = useParams()
  const guide = slug ? guidesData[slug] : null

  if (!guide) {
    return (
      <MainLayout>
        <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
          <h1 className="font-serif text-4xl text-[#142D4E] mb-4">Guide Not Found</h1>
          <p className="text-[#142D4E]/60 mb-8">The area guide you are looking for does not exist.</p>
          <Link to="/" className="bg-[#142D4E] text-white px-6 py-3 rounded-lg hover:bg-[#C6A15B] transition-colors">Back to Home</Link>
        </div>
      </MainLayout>
    )
  }

  return (
    <MainLayout>
      {/* HERO */}
      <div className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <img src={guide.heroImg} alt={guide.title} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-[#0A1628]/70" />
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#C6A15B] font-bold block mb-4">Market Insights</span>
          <h1 className="font-serif text-5xl md:text-6xl text-white mb-6">{guide.title}</h1>
          <p className="text-white/80 text-lg md:text-xl font-light">{guide.subtitle}</p>
        </div>
      </div>

      {/* CONTENT */}
      <div className="max-w-3xl mx-auto px-6 py-20">
        <p className="text-xl text-[#142D4E]/80 leading-relaxed font-light mb-12 border-l-4 border-[#C6A15B] pl-6">
          {guide.intro}
        </p>

        <div className="space-y-12">
          {guide.sections.map((section: any, i: number) => (
            <div key={i}>
              <h2 className="font-serif text-3xl text-[#142D4E] mb-4">{section.h}</h2>
              <p className="text-[#142D4E]/70 leading-relaxed text-lg">{section.p}</p>
            </div>
          ))}
        </div>

        {/* CTA IN ARTICLE */}
        <div className="mt-16 bg-[#F7F5F0] p-8 rounded-2xl text-center border border-[#142D4E]/5">
          <h3 className="font-serif text-2xl text-[#142D4E] mb-4">Ready to explore properties in this area?</h3>
          <div className="flex gap-4 justify-center">
            <Button3D to="/properties" variant="gold">View Properties</Button3D>
            <Button3D to="/contact" variant="outline">Contact Us</Button3D>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}