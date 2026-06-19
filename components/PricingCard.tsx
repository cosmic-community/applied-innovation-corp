import type { PricingTier } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'
import { parseBullets } from '@/lib/utils'

export default function PricingCard({ tier }: { tier: PricingTier }) {
  const name = getMetafieldValue(tier.metadata?.name) || tier.title
  const price = getMetafieldValue(tier.metadata?.price)
  const period = getMetafieldValue(tier.metadata?.billing_period)
  const description = getMetafieldValue(tier.metadata?.description)
  const cta = getMetafieldValue(tier.metadata?.cta_label) || 'Get Started'
  const highlighted = Boolean(tier.metadata?.highlighted)
  const features = parseBullets(tier.metadata?.features)

  return (
    <div
      className={`flex flex-col rounded-2xl p-8 ${
        highlighted
          ? 'border-2 border-brand-600 bg-white shadow-xl ring-1 ring-brand-600'
          : 'border border-gray-200 bg-white'
      }`}
    >
      {highlighted && (
        <span className="mb-4 inline-block w-fit rounded-full bg-brand-600 px-3 py-1 text-xs font-semibold text-white">
          Most Popular
        </span>
      )}
      <h3 className="text-xl font-bold text-ink-900">{name}</h3>
      <div className="mt-4 flex items-baseline gap-1">
        <span className="text-4xl font-extrabold text-ink-900">{price || 'Custom'}</span>
        {period && <span className="text-sm text-ink-700">/ {period}</span>}
      </div>
      {description && <p className="mt-3 text-sm text-ink-700">{description}</p>}
      {features.length > 0 && (
        <ul className="mt-6 space-y-3">
          {features.map((f, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-ink-700">
              <span className="mt-0.5 text-accent-500">✓</span>
              {f}
            </li>
          ))}
        </ul>
      )}
      <a
        href="#contact"
        className={`mt-8 block rounded-lg px-4 py-3 text-center text-sm font-semibold transition-colors ${
          highlighted
            ? 'bg-brand-600 text-white hover:bg-brand-700'
            : 'bg-ink-900 text-white hover:bg-ink-800'
        }`}
      >
        {cta}
      </a>
    </div>
  )
}