import { SiteHeader, SiteFooter } from '@/components/SiteChrome'

/** Plain, readable layout for policy pages. Body is simple sections of paragraphs and lists. */
export default function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <SiteHeader />
      <main className="px-5 md:px-8 py-16 md:py-24">
        <article className="max-w-2xl mx-auto text-ink leading-relaxed [&_h2]:font-[family-name:var(--font-display)] [&_h2]:text-navy [&_h2]:text-2xl [&_h2]:mt-12 [&_h2]:mb-3 [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-4 [&_li]:mb-1.5 [&_a]:underline [&_a]:text-navy">
          <h1 className="font-[family-name:var(--font-display)] text-navy text-4xl md:text-5xl">{title}</h1>
          <p className="text-ink-soft text-sm mt-3 mb-10">Last updated {updated}</p>
          {children}
        </article>
      </main>
      <SiteFooter />
    </div>
  )
}
