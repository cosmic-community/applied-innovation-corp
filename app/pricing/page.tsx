import SectionHeading from '@/components/SectionHeading'
import PricingCard from '@/components/PricingCard'
import FaqAccordion from '@/components/FaqAccordion'
import { getPricingTiers, getFaqs } from '@/lib/cosmic'

export const metadata = {
  title: 'Pricing — Applied Innovation Corp',
}

export default async function PricingPage() {
  const [tiers, faqs] = await Promise.all([getPricingTiers(), getFaqs()])

  return (
    <div className="section">
      <div className="container-default">
        <SectionHeading
          eyebrow="Pricing"
          title="Engagements that fit your stage"
          subtitle="Diagnose, implement, then scale — with measurable ROI at every step."
        />
        {tiers.length === 0 ? (
          <p className="text-center text-ink-700">No pricing tiers available.</p>
        ) : (
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
            {tiers.map((tier) => (
              <PricingCard key={tier.id} tier={tier} />
            ))}
          </div>
        )}

        {faqs.length > 0 && (
          <div className="mx-auto mt-20 max-w-3xl">
            <SectionHeading eyebrow="FAQ" title="Pricing questions" />
            <FaqAccordion faqs={faqs} />
          </div>
        )}
      </div>
    </div>
  )
}