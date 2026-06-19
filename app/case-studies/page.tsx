import SectionHeading from '@/components/SectionHeading'
import CaseStudyCard from '@/components/CaseStudyCard'
import { getCaseStudies } from '@/lib/cosmic'

export const metadata = {
  title: 'Case Studies — Applied Innovation Corp',
}

export default async function CaseStudiesPage() {
  const studies = await getCaseStudies()

  return (
    <div className="section">
      <div className="container-default">
        <SectionHeading
          eyebrow="Case Studies"
          title="Real results, proven with evidence"
          subtitle="How we turned AI experiments into governed, revenue-impacting operations."
        />
        {studies.length === 0 ? (
          <p className="text-center text-ink-700">No case studies available.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {studies.map((study) => (
              <CaseStudyCard key={study.id} study={study} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}