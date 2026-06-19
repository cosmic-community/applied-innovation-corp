export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  centered = true,
}: {
  eyebrow?: string
  title: string
  subtitle?: string
  centered?: boolean
}) {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
      {eyebrow && (
        <span className="text-sm font-semibold uppercase tracking-wide text-brand-600">
          {eyebrow}
        </span>
      )}
      <h2 className="mt-2 text-3xl font-extrabold text-ink-900 sm:text-4xl">{title}</h2>
      {subtitle && (
        <p className={`mt-4 text-lg text-ink-700 ${centered ? 'mx-auto max-w-2xl' : ''}`}>
          {subtitle}
        </p>
      )}
    </div>
  )
}