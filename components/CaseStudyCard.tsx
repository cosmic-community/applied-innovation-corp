import Link from 'next/link'
import type { CaseStudy } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function CaseStudyCard({ study }: { study: CaseStudy }) {
  const title = getMetafieldValue(study.metadata?.title) || study.title
  const client = getMetafieldValue(study.metadata?.client)
  const hero = study.metadata?.hero_image
  const metrics = getMetafieldValue(study.metadata?.metric_highlights)

  return (
    <Link
      href={`/case-studies/${study.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all hover:-translate-y-1 hover:shadow-lg"
    >
      {hero?.imgix_url && (
        <img
          src={`${hero.imgix_url}?w=800&h=450&fit=crop&auto=format,compress`}
          alt={title}
          width={400}
          height={225}
          className="h-48 w-full object-cover"
        />
      )}
      <div className="flex flex-1 flex-col p-6">
        {client && (
          <span className="mb-2 text-xs font-semibold uppercase tracking-wide text-brand-600">
            {client}
          </span>
        )}
        <h3 className="text-lg font-bold text-ink-900 group-hover:text-brand-600">
          {title}
        </h3>
        {metrics && <p className="mt-3 text-sm text-ink-700">{metrics}</p>}
        <span className="mt-auto pt-4 text-sm font-semibold text-brand-600">
          Read case study →
        </span>
      </div>
    </Link>
  )
}