import SectionHeading from '@/components/SectionHeading'
import ServiceCard from '@/components/ServiceCard'
import { getServices } from '@/lib/cosmic'

export const metadata = {
  title: 'Services — Applied Innovation Corp',
}

export default async function ServicesPage() {
  const services = await getServices()

  return (
    <div className="section">
      <div className="container-default">
        <SectionHeading
          eyebrow="Services"
          title="AI Operations services"
          subtitle="Practical engagements that turn AI into safe, repeatable, measurable operations."
        />
        {services.length === 0 ? (
          <p className="text-center text-ink-700">No services available.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}