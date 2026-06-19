// app/services/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getService, getMetafieldValue } from '@/lib/cosmic'
import { parseBullets } from '@/lib/utils'

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const service = await getService(slug)

  if (!service) {
    notFound()
  }

  const name = getMetafieldValue(service.metadata?.name) || service.title
  const tagline = getMetafieldValue(service.metadata?.tagline)
  const emoji = getMetafieldValue(service.metadata?.icon_emoji) || '⚙️'
  const description = getMetafieldValue(service.metadata?.description)
  const tier = getMetafieldValue(service.metadata?.pricing_tier_label)
  const bullets = parseBullets(service.metadata?.outcome_bullets)
  const hero = service.metadata?.featured_image

  return (
    <div className="section">
      <div className="container-default max-w-3xl">
        <Link href="/services" className="text-sm font-semibold text-brand-600">
          ← Back to services
        </Link>

        <div className="mt-6 text-4xl">{emoji}</div>
        <h1 className="mt-4 text-3xl font-extrabold text-ink-900 sm:text-4xl">{name}</h1>
        {tagline && <p className="mt-3 text-lg text-ink-700">{tagline}</p>}
        {tier && (
          <span className="mt-4 inline-block rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
            {tier}
          </span>
        )}

        {hero?.imgix_url && (
          <img
            src={`${hero.imgix_url}?w=1600&h=800&fit=crop&auto=format,compress`}
            alt={name}
            width={800}
            height={400}
            className="mt-8 w-full rounded-2xl object-cover"
          />
        )}

        {description && (
          <p className="mt-8 whitespace-pre-line leading-relaxed text-ink-700">
            {description}
          </p>
        )}

        {bullets.length > 0 && (
          <div className="mt-8">
            <h2 className="text-xl font-bold text-ink-900">Outcomes</h2>
            <ul className="mt-4 space-y-2">
              {bullets.map((b, i) => (
                <li key={i} className="flex items-start gap-2 text-ink-700">
                  <span className="mt-1 text-accent-500">✓</span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        )}

        <Link
          href="/pricing"
          className="mt-10 inline-block rounded-lg bg-brand-600 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-700"
        >
          See pricing
        </Link>
      </div>
    </div>
  )
}