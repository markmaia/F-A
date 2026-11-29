import { useEffect, useState } from 'react'
import { useParams, Navigate, Link } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import SEO from '../components/SEO'
import Breadcrumbs from '../components/Breadcrumbs'
import { fetchArticleBySlug, articleJsonLd, type Article } from '../lib/articles'
import { absoluteUrl } from '../lib/seo'

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>()
  const [article, setArticle] = useState<Article | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    (async () => {
      const a = slug ? await fetchArticleBySlug(slug) : null
      setArticle(a)
      setLoading(false)
    })()
  }, [slug])

  if (loading) return <MainLayout><div className="py-40 text-center text-[#142D4E]/50">Loading…</div></MainLayout>
  if (!article) return <Navigate to="/blog" replace />

  const url = absoluteUrl(`/blog/${article.slug}`)
  const published = new Date(article.published_at).toLocaleDateString('en-KE', { year: 'numeric', month: 'long', day: 'numeric' })

  return (
    <MainLayout>
      <SEO
        title={article.seo_title ?? `${article.title} | F&A Real Estate Journal`}
        description={article.seo_description ?? article.excerpt}
        path={`/blog/${article.slug}`}
        ogImage={article.cover_image ?? undefined}
        ogType="article"
        publishedTime={article.published_at}
        modifiedTime={article.updated_at}
        jsonLd={articleJsonLd(article, url)}
      />
      <Breadcrumbs crumbs={[
        { name: 'Home', path: '/' },
        { name: 'Journal', path: '/blog' },
        { name: article.title, path: `/blog/${article.slug}` },
      ]} />

      <article className="max-w-3xl mx-auto px-6 py-16">
        <span className="text-[10px] uppercase tracking-[0.2em] text-[#C6A15B] font-bold">{article.category}</span>
        <h1 className="font-serif text-4xl md:text-5xl text-[#142D4E] mt-3 mb-4">{article.title}</h1>
        <div className="flex items-center gap-3 text-[11px] uppercase tracking-widest text-[#142D4E]/50 font-bold mb-8">
          <span>{published}</span>
          <span className="w-1 h-1 rounded-full bg-[#C6A15B]" />
          <span>{article.author_name}</span>
        </div>
        {article.cover_image && (
          <img
            src={article.cover_image}
            alt={`${article.title} — F&A Real Estate Journal`}
            width={1200}
            height={675}
            loading="eager"
            className="w-full rounded-2xl mb-10"
          />
        )}
        <div
          className="max-w-none text-[#142D4E]/75"
          dangerouslySetInnerHTML={{ __html: article.body }}
        />
        {article.tags.length > 0 && (
          <div className="mt-12 flex flex-wrap gap-2">
            {article.tags.map(tag => (
              <span key={tag} className="text-[10px] uppercase tracking-widest bg-[#F7F5F0] text-[#142D4E]/60 px-3 py-1 rounded-full">
                {tag}
              </span>
            ))}
          </div>
        )}
        <div className="mt-16 border-t border-[#142D4E]/10 pt-8">
          <Link to="/blog" className="text-[#C6A15B] text-sm font-bold uppercase tracking-widest">
            ← All articles
          </Link>
        </div>
      </article>
    </MainLayout>
  )
}
