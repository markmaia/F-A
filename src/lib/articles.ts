import { supabase } from './supabase'

export interface Article {
  id: string
  slug: string
  title: string
  excerpt: string
  body: string
  cover_image: string | null
  category: string
  tags: string[]
  author_name: string
  author_title: string | null
  seo_title: string | null
  seo_description: string | null
  published_at: string
  updated_at: string
}

export async function fetchPublishedArticles(limit = 50): Promise<Article[]> {
  const { data, error } = await supabase
    .from('articles')
    .select('*')
    .eq('status', 'published')
    .lte('published_at', new Date().toISOString())
    .order('published_at', { ascending: false })
    .limit(limit)
  if (error) { console.error(error); return [] }
  return (data ?? []) as Article[]
}

export async function fetchArticleBySlug(slug: string): Promise<Article | null> {
  const { data } = await supabase
    .from('articles')
    .select('*')
    .eq('slug', slug)
    .eq('status', 'published')
    .maybeSingle()
  return (data as Article) ?? null
}

export function articleJsonLd(a: Article, url: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    description: a.excerpt,
    image: a.cover_image ? [a.cover_image] : undefined,
    datePublished: a.published_at,
    dateModified: a.updated_at,
    author: { '@type': 'Person', name: a.author_name },
    publisher: {
      '@type': 'Organization',
      name: 'F&A Real Estate',
      logo: { '@type': 'ImageObject', url: 'https://fandarealestate.co.ke/logo.png' },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
  }
}
