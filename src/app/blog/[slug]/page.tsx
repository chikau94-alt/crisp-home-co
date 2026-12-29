import { siteConfig } from '@config/site.config'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import { getBlogPost, BLOG_POSTS } from '@config/content/blog'
import { SiteHeader, SiteFooter } from '@/components/SiteChrome'
import { jsonLd, breadcrumbSchema, BUSINESS_ID, pageMetadata } from '@/lib/seo'

interface Props { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return BLOG_POSTS.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getBlogPost(slug)
  if (!post) return {}
  const title = post.seoTitle.includes(siteConfig.business.name)
    ? post.seoTitle
    : `${post.seoTitle} — ${siteConfig.business.name}`
  return pageMetadata({
    title,
    description:   post.description,
    path:          `/blog/${post.slug}`,
    type:          'article',
    publishedTime: post.publishedAt,
  })
}

// Bold and links inside a line
function renderInline(text: string): string {
  return text
    .replace(/\*\*(.+?)\*\*/g, '<strong class="text-ink font-semibold">$1</strong>')
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" class="text-sage hover:text-sage-soft underline underline-offset-2 transition-colors">$1</a>')
}

const TABLE_ROW = /^\|(.+)\|$/
const TABLE_DIVIDER = /^[|\-:\s]+$/

// Render markdown-ish content (headers, tables, lists, links, bold) line by line,
// so a list or table only takes in its own consecutive lines and every other
// non-empty line becomes its own paragraph, even one that starts with bold or a link.
function renderContent(content: string): string {
  const lines = content.trim().split('\n')
  const out: string[] = []
  let i = 0
  while (i < lines.length) {
    const line = lines[i]

    // Tables: consecutive | rows. A divider row (|---|---|) after the first row makes it a header.
    if (TABLE_ROW.test(line)) {
      const rows: string[] = []
      while (i < lines.length && TABLE_ROW.test(lines[i])) rows.push(lines[i++])
      const cells = (row: string) => row.slice(1, -1).split('|').map(c => renderInline(c.trim()))
      const hasHeader = rows.length > 1 && TABLE_DIVIDER.test(rows[1])
      const head = hasHeader
        ? `<thead><tr>${cells(rows[0]).map(c => `<th class="px-4 py-2 text-xs uppercase tracking-wide text-mist font-medium border border-cream-deep bg-cream text-left">${c}</th>`).join('')}</tr></thead>`
        : ''
      const body = rows
        .slice(hasHeader ? 2 : 0)
        .filter(row => !TABLE_DIVIDER.test(row))
        .map(row => `<tr>${cells(row).map(c => `<td class="px-4 py-2 text-sm border border-cream-deep text-ink">${c}</td>`).join('')}</tr>`)
        .join('\n')
      out.push(`<div class="overflow-x-auto mb-6"><table class="w-full border-collapse border border-cream-deep rounded-lg overflow-hidden">${head}<tbody>${body}</tbody></table></div>`)
      continue
    }

    // Unordered lists: consecutive "- " lines
    if (line.startsWith('- ')) {
      const items: string[] = []
      while (i < lines.length && lines[i].startsWith('- ')) {
        items.push(`<li class="text-ink-soft text-sm leading-relaxed">${renderInline(lines[i++].slice(2))}</li>`)
      }
      out.push(`<ul class="list-disc list-outside pl-5 mb-4 flex flex-col gap-1">${items.join('\n')}</ul>`)
      continue
    }

    i++
    if (line.trim() === '') continue
    if (line.startsWith('## ')) {
      out.push(`<h2 class="font-[family-name:var(--font-display)] text-navy text-2xl mt-10 mb-4">${renderInline(line.slice(3))}</h2>`)
    } else if (line.startsWith('### ')) {
      out.push(`<h3 class="font-[family-name:var(--font-display)] text-navy text-lg mt-6 mb-2">${renderInline(line.slice(4))}</h3>`)
    } else if (line.trim() === '---') {
      out.push('<hr class="border-cream-deep my-8">')
    } else {
      out.push(`<p class="text-ink-soft text-base leading-relaxed mb-4">${renderInline(line)}</p>`)
    }
  }
  return out.join('\n')
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = getBlogPost(slug)
  if (!post) notFound()

  // Same-category posts first, newest first, then the newest of the rest.
  const byDate = (a: { publishedAt: string }, b: { publishedAt: string }) => b.publishedAt.localeCompare(a.publishedAt)
  const others = BLOG_POSTS.filter(p => p.slug !== slug)
  const relatedPosts = [
    ...others.filter(p => p.category === post.category).sort(byDate),
    ...others.filter(p => p.category !== post.category).sort(byDate),
  ].slice(0, 3)
  const fmtDate = (d: string) =>
    new Date(`${d}T12:00:00`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })

  return (
    <div className="min-h-screen flex flex-col bg-cream font-[family-name:var(--font-body)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd([
          {
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: post.title,
            description: post.description,
            datePublished: post.publishedAt,
            dateModified:  post.updatedAt ?? post.publishedAt,
            image:         `${siteConfig.business.siteUrl}/opengraph-image`,
            mainEntityOfPage: `${siteConfig.business.siteUrl}/blog/${post.slug}`,
            author: { '@id': BUSINESS_ID },
            publisher: { '@id': BUSINESS_ID },
          },
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Guides', path: '/blog' },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
        ]) }}
      />
      <SiteHeader />

      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, var(--color-navy) 0%, var(--color-navy-deep) 100%)' }}
           className="px-6 py-12 md:py-16">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <Link href="/" className="font-[family-name:var(--font-display)] text-white/70 hover:text-white transition-colors text-sm">
              {siteConfig.branding.logo.text}
            </Link>
            <span className="text-white/30">/</span>
            <Link href="/blog" className="text-white/70 hover:text-white transition-colors text-sm">
              Blog
            </Link>
          </div>
          <p className="text-sage text-xs uppercase tracking-widest mb-3">{post.category}</p>
          <h1 className="font-[family-name:var(--font-display)] text-white text-3xl md:text-4xl leading-tight mb-4">
            {post.title}
          </h1>
          <p className="text-white/40 text-sm">
            <time dateTime={post.publishedAt}>{fmtDate(post.publishedAt)}</time>
            {post.updatedAt && post.updatedAt !== post.publishedAt && (
              <> · Updated <time dateTime={post.updatedAt}>{fmtDate(post.updatedAt)}</time></>
            )}
            {' · '}{post.readTime} min read
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-2xl mx-auto px-6 py-12">
        <div
          className="prose-crisp"
          dangerouslySetInnerHTML={{ __html: renderContent(post.content) }}
        />
      </div>

      {/* CTA */}
      <div className="max-w-2xl mx-auto px-6 pb-8">
        <div className="bg-navy rounded-xl p-6 md:p-8 text-center">
          <p className="font-[family-name:var(--font-display)] text-white text-2xl mb-2">
            {siteConfig.business.tagline}
          </p>
          <p className="text-white/50 text-sm mb-6">
            Your exact price before you book. A 2-hour window you pick. A photo of every room when it&apos;s done.
          </p>
          <Link
            href="/book"
            className="inline-block px-8 py-3 rounded-md bg-sage text-navy font-semibold text-sm hover:bg-sage-soft transition-colors"
          >
            See My Price →
          </Link>
        </div>
      </div>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <div className="max-w-2xl mx-auto px-6 py-8 border-t border-cream-deep">
          <p className="text-xs uppercase tracking-widest text-mist mb-6">More guides</p>
          <div className="flex flex-col gap-4">
            {relatedPosts.map(p => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="group flex flex-col gap-1">
                <p className="font-[family-name:var(--font-display)] text-navy text-base group-hover:text-sage transition-colors">
                  {p.title}
                </p>
                <p className="text-mist text-xs">{p.readTime} min read</p>
              </Link>
            ))}
          </div>
        </div>
      )}
      <SiteFooter />
    </div>
  )
}
