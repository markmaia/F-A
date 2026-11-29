import MainLayout from '../layouts/MainLayout'
import SEO from '../components/SEO'
import { supabase } from '../lib/supabase'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'


const featuredArticle = {
  title: 'The 2024 Nairobi Real Estate Forecast: What Buyers Need to Know.',
  excerpt: 'From shifting interest rates to the rise of off-plan luxury developments in Kilimani, here is our comprehensive analysis of where the market is heading this year.',
  img: 'https://images.unsplash.com/photo-1611348524140-53c9a25263d1?w=1200',
  category: 'Market Insights',
  date: 'October 24, 2024',
  readTime: '6 min read'
}

const articles = [
  {
    title: 'Why Diaspora Investors Are Flocking to the Kenyan Coast',
    excerpt: 'Diani and Malindi are experiencing a surge in foreign direct investment. We break down the rental yields and lifestyle benefits driving this trend.',
    img: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=600',
    category: 'Diaspora',
    date: 'October 18, 2024',
    readTime: '4 min read'
  },
  {
    title: 'Off-Plan vs. Ready Properties: Which is Right for You?',
    excerpt: 'A detailed comparison of the risks, rewards, and payment plans associated with off-plan apartments versus fully completed homes in Nairobi.',
    img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600',
    category: 'Buyer Guides',
    date: 'October 12, 2024',
    readTime: '5 min read'
  },
  {
    title: 'The Anatomy of a Luxury Villa in Karen',
    excerpt: 'What defines a luxury property in Karen? We explore the architectural trends, land sizes, and amenities that command premium prices.',
    img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600',
    category: 'Lifestyle',
    date: 'October 05, 2024',
    readTime: '7 min read'
  }
]

export default function Blog() {
  return (
    <MainLayout>
      <SEO title="Kenya Real Estate Insights & Market News | F&A Journal" description="Expert analysis, buyer guides and market reports on Kenyan real estate. Read the F&A Journal for diaspora investment and property advice." path="/blog" />
      {/* PREMIUM HEADER BANNER */}
      <div className="bg-[#0A1628] py-24 relative overflow-hidden">
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#C6A15B] font-bold block mb-4">The F&A Journal</span>
          <h1 className="font-serif text-5xl md:text-6xl text-[#F7F5F0] mb-6 leading-tight">Market Insights & News.</h1>
          <p className="text-[#F7F5F0]/60 text-lg font-light leading-relaxed max-w-2xl mx-auto">
            Expert analysis, buyer guides, and the latest trends in the Kenyan luxury real estate market.
          </p>
        </div>
      </div>

      {/* FEATURED ARTICLE */}
      <section className="max-w-7xl mx-auto px-6 -mt-12 relative z-20 mb-24">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl shadow-[0_20px_50px_-10px_rgba(20,45,78,0.1)] overflow-hidden border border-[#142D4E]/5"
        >
          <div className="grid md:grid-cols-2">
            <div className="h-[300px] md:h-auto relative overflow-hidden group">
              <img 
                src={featuredArticle.img} 
                alt={featuredArticle.title} 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
              />
              <div className="absolute top-6 left-6 bg-[#C6A15B] text-[#142D4E] px-4 py-1.5 rounded-full text-[10px] uppercase tracking-widest font-bold">
                {featuredArticle.category}
              </div>
            </div>
            <div className="p-10 md:p-16 flex flex-col justify-center">
              <div className="flex items-center gap-4 text-[10px] uppercase tracking-widest text-[#142D4E]/40 font-bold mb-6">
                <span>{featuredArticle.date}</span>
                <span className="w-1 h-1 rounded-full bg-[#C6A15B]" />
                <span>{featuredArticle.readTime}</span>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl text-[#142D4E] mb-6 leading-tight hover:text-[#C6A15B] transition-colors cursor-pointer">
                {featuredArticle.title}
              </h2>
              <p className="text-[#142D4E]/60 leading-relaxed mb-8">
                {featuredArticle.excerpt}
              </p>
              <Link to="#" className="inline-flex items-center gap-2 text-[#C6A15B] font-bold uppercase tracking-widest text-xs group">
                Read Full Article 
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ARTICLE GRID */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="flex items-center justify-between mb-12 border-b border-[#142D4E]/10 pb-6">
          <h2 className="font-serif text-3xl text-[#142D4E]">Latest Articles</h2>
          <div className="hidden md:flex gap-6">
            {['All', 'Market Insights', 'Buyer Guides', 'Diaspora', 'Lifestyle'].map((cat, i) => (
              <button key={cat} className={`text-[10px] uppercase tracking-widest font-bold transition-colors ${i === 0 ? 'text-[#C6A15B]' : 'text-[#142D4E]/40 hover:text-[#142D4E]'}`}>
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {articles.map((article, i) => (
            <motion.div
              key={article.title}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="group cursor-pointer flex flex-col"
            >
              <div className="relative h-[250px] rounded-2xl overflow-hidden mb-6">
                <img src={article.img} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-[#142D4E] px-3 py-1 rounded-full text-[9px] uppercase tracking-widest font-bold">
                  {article.category}
                </div>
              </div>
              <div className="flex items-center gap-3 text-[10px] uppercase tracking-widest text-[#142D4E]/40 font-bold mb-3">
                <span>{article.date}</span>
                <span className="w-1 h-1 rounded-full bg-[#C6A15B]" />
                <span>{article.readTime}</span>
              </div>
              <h3 className="font-serif text-2xl text-[#142D4E] mb-3 group-hover:text-[#C6A15B] transition-colors leading-snug">
                {article.title}
              </h3>
              <p className="text-sm text-[#142D4E]/60 leading-relaxed mb-4 line-clamp-3">
                {article.excerpt}
              </p>
              <Link to="#" className="text-[#C6A15B] text-xs font-bold uppercase tracking-widest mt-auto inline-flex items-center gap-2">
                Read More <span className="group-hover:translate-x-1 transition-transform">→</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* NEWSLETTER CTA */}
      <section className="bg-[#142D4E] py-24 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="font-serif text-4xl text-white mb-4">Never Miss an Insight.</h2>
          <p className="text-white/60 mb-8 max-w-lg mx-auto">
            Join our private list to receive off-market opportunities, market reports, and exclusive real estate news directly to your inbox.
          </p>
          <form 
            onSubmit={async (e) => { 
              e.preventDefault() 
              const form = e.currentTarget
              const email = (form.elements.namedItem('email') as HTMLInputElement).value
              if (!email) return
              const { error } = await supabase.from('subscribers').insert([{ email }])
              if (error) {
                if (error.code === '23505') alert('This email is already subscribed!')
                else alert('Error: ' + error.message)
              } else {
                alert('Thank you! You have been added to the Private List.')
                form.reset()
              }
            }} 
            className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
          >
            <input 
              type="email" 
              name="email"
              required
              placeholder="Your email address" 
              className="flex-1 bg-white/5 border border-white/10 p-4 rounded-lg text-white placeholder:text-white/30 focus:outline-none focus:border-[#C6A15B]"
            />
            <button type="submit" className="bg-[#C6A15B] text-[#142D4E] font-bold px-8 py-4 rounded-lg hover:bg-white transition-colors uppercase tracking-widest text-xs">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </MainLayout>
  )
}