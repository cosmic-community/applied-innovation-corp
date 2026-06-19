import Hero from '@/components/Hero'
import SectionHeading from '@/components/SectionHeading'
import ServiceCard from '@/components/ServiceCard'
import PricingCard from '@/components/PricingCard'
import TestimonialCard from '@/components/TestimonialCard'
import FaqAccordion from '@/components/FaqAccordion'
import {
  getServices,
  getPricingTiers,
  getTestimonials,
  getFaqs,
} from '@/lib/cosmic'

export default async function HomePage() {
  const [services, tiers, testimonials, faqs] = await Promise.all([
    getServices(),
    getPricingTiers(),
    getTestimonials(),
    getFaqs(),
  ])

  return (
    <>
      <Hero />

      {services.length > 0 && (
        <section className="section">
          <div className="container-default">
            <SectionHeading
              eyebrow="What we do"
              title="From experimentation to governed operations"
              subtitle="AI adoption, workflow automation, governance, and proof of business value — in one practice."
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          </div>
        </section>
      )}

      {tiers.length > 0 && (
        <section className="section bg-gray-50">
          <div className="container-default">
            <SectionHeading
              eyebrow="Pricing"
              title="Engagements that fit your stage"
              subtitle="Start with a diagnostic, implement governed workflows, then scale with advisory."
            />
            <div className="grid gap-6 md:grid-cols-3">
              {tiers.map((tier) => (
                <PricingCard key={tier.id} tier={tier} />
              ))}
            </div>
          </div>
        </section>
      )}

      {testimonials.length > 0 && (
        <section className="section">
          <div className="container-default">
            <SectionHeading
              eyebrow="Proof"
              title="Evidence-backed business impact"
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((t) => (
                <TestimonialCard key={t.id} testimonial={t} />
              ))}
            </div>
          </div>
        </section>
      )}

      {faqs.length > 0 && (
        <section className="section bg-gray-50">
          <div className="container-default max-w-3xl">
            <SectionHeading eyebrow="FAQ" title="Common questions" />
            <FaqAccordion faqs={faqs} />
          </div>
        </section>
      )}
    </>
  )
}