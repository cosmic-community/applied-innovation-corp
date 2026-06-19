// app/docs/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import CodeBlock from '@/components/CodeBlock'
import { getDocArticle, getMetafieldValue } from '@/lib/cosmic'
import { formatDate } from '@/lib/utils'

export default async function DocArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const article = await getDocArticle(slug)

  if (!article) {
    notFound()
  }

  const title = getMetafieldValue(article.metadata?.title) || article.title
  const content = getMetafieldValue(article.metadata?.content)
  const lastUpdated = getMetafieldValue(article.metadata?.last_updated)
  const section = article.metadata?.section

  return (
    <div className="section">
      <div className="container-default max-w-3xl">
        <Link href="/docs" className="text-sm font-semibold text-brand-600">
          ← Back to docs
        </Link>

        {section && (
          <span className="mt-6 block text-xs font-semibold uppercase tracking-wide text-ink-700">
            {getMetafieldValue(section.metadata?.name) || section.title}
          </span>
        )}
        <h1 className="mt-2 text-3xl font-extrabold text-ink-900 sm:text-4xl">{title}</h1>
        {lastUpdated && (
          <p className="mt-2 text-sm text-ink-700">
            Last updated {formatDate(lastUpdated)}
          </p>
        )}

        {content && (
          <div className="prose prose-slate mt-8 max-w-none whitespace-pre-line">
            {content}
          </div>
        )}

        {article.metadata?.code_sample && (
          <div className="mt-8">
            <h2 className="mb-3 text-lg font-bold text-ink-900">Code Sample</h2>
            <CodeBlock
              code={article.metadata.code_sample}
              language={article.metadata.language}
            />
          </div>
        )}
      </div>
    </div>
  )
}