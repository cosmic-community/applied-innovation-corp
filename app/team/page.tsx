import SectionHeading from '@/components/SectionHeading'
import TeamCard from '@/components/TeamCard'
import { getTeamMembers } from '@/lib/cosmic'

export const metadata = {
  title: 'Team — Applied Innovation Corp',
}

export default async function TeamPage() {
  const members = await getTeamMembers()

  return (
    <div className="section">
      <div className="container-default">
        <SectionHeading
          eyebrow="Team"
          title="The people behind AIC"
          subtitle="Operators, engineers, and governance experts who make AI work in the real world."
        />
        {members.length === 0 ? (
          <p className="text-center text-ink-700">No team members available.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {members.map((member) => (
              <TeamCard key={member.id} member={member} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}