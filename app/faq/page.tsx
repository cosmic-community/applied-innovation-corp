import SectionHeading from '@/components/SectionHeading'
import FaqAccordion from '@/components/FaqAccordion'
import { getFaqs, getMetafieldValue } from '@/lib/cosmic'
import type { Faq } from '@/types'

export const metadata = {
  title: 'FAQ — Applied Innovation Corp',
}

export default async function FaqPage() {
  const faqs = await getFaqs()

  const grouped: Record<string, Faq[]> = {}
  for (const faq of faqs) {
    const category = getMetafieldValue(faq.metadata?.category) || 'General'
    const existing = grouped[category]
    if (existing) {
      existing.push(faq)
    } else {
      grouped[category] = [faq]
    }
  }

  const categories = Object.keys(grouped)

  return (
    <div className="section">
      <div className="container-default max-w-3xl">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently asked questions"
          subtitle="Everything you need to know about working with AIC."
        />

        {categories.length === 0 ? (
          <p className="text-center text-ink-700">No FAQs available.</p>
        ) : (
          <div className="space-y-12">
            {categories.map((category) => {
              const items = grouped[category]
              if (!items || items.length === 0) return null
              return (
                <div key={category}>
                  <h2 className="mb-4 text-lg font-bold text-ink-900">{category}</h2>
                  <FaqAccordion faqs={items} />
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}