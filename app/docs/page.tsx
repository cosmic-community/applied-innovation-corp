import Link from 'next/link'
import SectionHeading from '@/components/SectionHeading'
import { getDocSections, getDocArticles, getMetafieldValue } from '@/lib/cosmic'
import type { DocArticle } from '@/types'

export const metadata = {
  title: 'Documentation — Applied Innovation Corp',
}

export default async function DocsPage() {
  const [sections, articles] = await Promise.all([
    getDocSections(),
    getDocArticles(),
  ])

  const articlesBySection: Record<string, DocArticle[]> = {}
  for (const article of articles) {
    const sectionId = article.metadata?.section?.id || 'uncategorized'
    const existing = articlesBySection[sectionId]
    if (existing) {
      existing.push(article)
    } else {
      articlesBySection[sectionId] = [article]
    }
  }

  return (
    <div className="section">
      <div className="container-default">
        <SectionHeading
          eyebrow="Documentation"
          title="ProofOps documentation"
          subtitle="Guides, references, and code samples for operationalizing AI."
        />

        {sections.length === 0 ? (
          <p className="text-center text-ink-700">No documentation available.</p>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {sections.map((section) => {
              const sectionArticles = articlesBySection[section.id] || []
              const emoji = getMetafieldValue(section.metadata?.icon_emoji) || '📚'
              const name = getMetafieldValue(section.metadata?.name) || section.title
              const description = getMetafieldValue(section.metadata?.description)
              return (
                <div
                  key={section.id}
                  className="rounded-2xl border border-gray-200 bg-white p-6"
                >
                  <div className="mb-3 text-3xl">{emoji}</div>
                  <h3 className="text-lg font-bold text-ink-900">{name}</h3>
                  {description && (
                    <p className="mt-2 text-sm text-ink-700">{description}</p>
                  )}
                  {sectionArticles.length > 0 && (
                    <ul className="mt-4 space-y-2">
                      {sectionArticles.map((article) => (
                        <li key={article.id}>
                          <Link
                            href={`/docs/${article.slug}`}
                            className="text-sm font-medium text-brand-600 hover:text-brand-700"
                          >
                            {getMetafieldValue(article.metadata?.title) || article.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}