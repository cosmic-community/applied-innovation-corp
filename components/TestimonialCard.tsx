import type { Testimonial } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const quote = getMetafieldValue(testimonial.metadata?.quote)
  const clientName = getMetafieldValue(testimonial.metadata?.client_name)
  const role = getMetafieldValue(testimonial.metadata?.role)
  const company = getMetafieldValue(testimonial.metadata?.company)
  const metric = getMetafieldValue(testimonial.metadata?.result_metric)
  const headshot = testimonial.metadata?.headshot

  return (
    <figure className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6">
      {metric && (
        <div className="mb-4 text-2xl font-extrabold text-brand-600">{metric}</div>
      )}
      <blockquote className="flex-1 text-ink-700">"{quote}"</blockquote>
      <figcaption className="mt-6 flex items-center gap-3">
        {headshot?.imgix_url && (
          <img
            src={`${headshot.imgix_url}?w=96&h=96&fit=crop&auto=format,compress`}
            alt={clientName}
            width={48}
            height={48}
            className="h-12 w-12 rounded-full object-cover"
          />
        )}
        <div>
          <div className="text-sm font-semibold text-ink-900">{clientName}</div>
          <div className="text-xs text-ink-700">
            {role}
            {role && company && ', '}
            {company}
          </div>
        </div>
      </figcaption>
    </figure>
  )
}