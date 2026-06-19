import type { TeamMember } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'
import { parseBullets } from '@/lib/utils'

export default function TeamCard({ member }: { member: TeamMember }) {
  const name = getMetafieldValue(member.metadata?.name) || member.title
  const role = getMetafieldValue(member.metadata?.role)
  const bio = getMetafieldValue(member.metadata?.bio)
  const linkedin = getMetafieldValue(member.metadata?.linkedin_url)
  const photo = member.metadata?.photo
  const expertise = parseBullets(member.metadata?.expertise).slice(0, 4)

  return (
    <div className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6">
      {photo?.imgix_url && (
        <img
          src={`${photo.imgix_url}?w=240&h=240&fit=crop&auto=format,compress`}
          alt={name}
          width={120}
          height={120}
          className="mb-4 h-28 w-28 rounded-full object-cover"
        />
      )}
      <h3 className="text-lg font-bold text-ink-900">{name}</h3>
      {role && <p className="text-sm font-medium text-brand-600">{role}</p>}
      {bio && <p className="mt-3 text-sm text-ink-700">{bio}</p>}
      {expertise.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {expertise.map((e, i) => (
            <span
              key={i}
              className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-ink-700"
            >
              {e}
            </span>
          ))}
        </div>
      )}
      {linkedin && (
        <a
          href={linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex w-fit items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700"
        >
          LinkedIn →
        </a>
      )}
    </div>
  )
}