import Link from 'next/link'
import type { Service } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'
import { parseBullets } from '@/lib/utils'

export default function ServiceCard({ service }: { service: Service }) {
  const name = getMetafieldValue(service.metadata?.name) || service.title
  const tagline = getMetafieldValue(service.metadata?.tagline)
  const emoji = getMetafieldValue(service.metadata?.icon_emoji) || '⚙️'
  const tier = getMetafieldValue(service.metadata?.pricing_tier_label)
  const bullets = parseBullets(service.metadata?.outcome_bullets).slice(0, 3)

  return (
    <Link
      href={`/services/${service.slug}`}
      className="group flex flex-col rounded-2xl border border-gray-200 bg-white p-6 transition-all hover:-translate-y-1 hover:border-brand-300 hover:shadow-lg"
    >
      <div className="mb-4 text-3xl">{emoji}</div>
      <h3 className="mb-1 text-lg font-bold text-ink-900 group-hover:text-brand-600">
        {name}
      </h3>
      {tagline && <p className="mb-4 text-sm text-ink-700">{tagline}</p>}
      {bullets.length > 0 && (
        <ul className="mb-4 space-y-1.5">
          {bullets.map((b, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-ink-700">
              <span className="mt-0.5 text-accent-500">✓</span>
              {b}
            </li>
          ))}
        </ul>
      )}
      {tier && (
        <span className="mt-auto inline-block w-fit rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
          {tier}
        </span>
      )}
    </Link>
  )
}