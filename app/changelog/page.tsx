import SectionHeading from '@/components/SectionHeading'
import { getChangelogEntries, getMetafieldValue } from '@/lib/cosmic'
import { formatDate } from '@/lib/utils'

export const metadata = {
  title: 'Changelog — Applied Innovation Corp',
}

function changeTypeColor(type: string): string {
  const t = type.toLowerCase()
  if (t.includes('feature') || t.includes('new')) return 'bg-accent-500/10 text-accent-600'
  if (t.includes('fix')) return 'bg-amber-100 text-amber-700'
  if (t.includes('break')) return 'bg-red-100 text-red-700'
  return 'bg-brand-50 text-brand-700'
}

export default async function ChangelogPage() {
  const entries = await getChangelogEntries()

  return (
    <div className="section">
      <div className="container-default max-w-3xl">
        <SectionHeading
          eyebrow="Changelog"
          title="Product updates"
          subtitle="What's new in the AIC ProofOps platform."
        />

        {entries.length === 0 ? (
          <p className="text-center text-ink-700">No changelog entries available.</p>
        ) : (
          <div className="space-y-10">
            {entries.map((entry) => {
              const version = getMetafieldValue(entry.metadata?.version) || entry.title
              const changeType = getMetafieldValue(entry.metadata?.change_type)
              const releaseDate = getMetafieldValue(entry.metadata?.release_date)
              const notes = getMetafieldValue(entry.metadata?.notes)
              return (
                <div
                  key={entry.id}
                  className="rounded-2xl border border-gray-200 bg-white p-6"
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-xl font-bold text-ink-900">{version}</span>
                    {changeType && (
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${changeTypeColor(changeType)}`}
                      >
                        {changeType}
                      </span>
                    )}
                    {releaseDate && (
                      <span className="text-sm text-ink-700">
                        {formatDate(releaseDate)}
                      </span>
                    )}
                  </div>
                  {notes && (
                    <p className="mt-4 whitespace-pre-line leading-relaxed text-ink-700">
                      {notes}
                    </p>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}