// app/case-studies/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getCaseStudy, getMetafieldValue } from '@/lib/cosmic'
import { parseBullets } from '@/lib/utils'

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const study = await getCaseStudy(slug)

  if (!study) {
    notFound()
  }

  const title = getMetafieldValue(study.metadata?.title) || study.title
  const client = getMetafieldValue(study.metadata?.client)
  const challenge = getMetafieldValue(study.metadata?.challenge)
  const solution = getMetafieldValue(study.metadata?.solution)
  const results = getMetafieldValue(study.metadata?.results)
  const hero = study.metadata?.hero_image
  const metrics = parseBullets(study.metadata?.metric_highlights)
  const relatedService = study.metadata?.related_service

  return (
    <div className="section">
      <div className="container-default max-w-3xl">
        <Link href="/case-studies" className="text-sm font-semibold text-brand-600">
          ← Back to case studies
        </Link>

        {client && (
          <span className="mt-6 block text-sm font-semibold uppercase tracking-wide text-brand-600">
            {client}
          </span>
        )}
        <h1 className="mt-2 text-3xl font-extrabold text-ink-900 sm:text-4xl">{title}</h1>

        {hero?.imgix_url && (
          <img
            src={`${hero.imgix_url}?w=1600&h=800&fit=crop&auto=format,compress`}
            alt={title}
            width={800}
            height={400}
            className="mt-8 w-full rounded-2xl object-cover"
          />
        )}

        {metrics.length > 0 && (
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {metrics.map((m, i) => (
              <div
                key={i}
                className="rounded-xl border border-gray-200 bg-gray-50 p-4 text-center font-semibold text-brand-700"
              >
                {m}
              </div>
            ))}
          </div>
        )}

        {challenge && (
          <section className="mt-10">
            <h2 className="text-xl font-bold text-ink-900">The Challenge</h2>
            <p className="mt-3 whitespace-pre-line leading-relaxed text-ink-700">
              {challenge}
            </p>
          </section>
        )}

        {solution && (
          <section className="mt-8">
            <h2 className="text-xl font-bold text-ink-900">The Solution</h2>
            <p className="mt-3 whitespace-pre-line leading-relaxed text-ink-700">
              {solution}
            </p>
          </section>
        )}

        {results && (
          <section className="mt-8">
            <h2 className="text-xl font-bold text-ink-900">The Results</h2>
            <p className="mt-3 whitespace-pre-line leading-relaxed text-ink-700">
              {results}
            </p>
          </section>
        )}

        {relatedService && (
          <div className="mt-10 rounded-2xl border border-gray-200 bg-gray-50 p-6">
            <span className="text-xs font-semibold uppercase tracking-wide text-ink-700">
              Related service
            </span>
            <Link
              href={`/services/${relatedService.slug}`}
              className="mt-1 block text-lg font-bold text-brand-600 hover:text-brand-700"
            >
              {getMetafieldValue(relatedService.metadata?.name) || relatedService.title} →
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}