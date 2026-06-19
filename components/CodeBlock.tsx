import { getMetafieldValue } from '@/lib/cosmic'

export default function CodeBlock({
  code,
  language,
}: {
  code?: string
  language?: string
}) {
  const codeStr = getMetafieldValue(code)
  const lang = getMetafieldValue(language)

  if (!codeStr) return null

  return (
    <div className="overflow-hidden rounded-xl border border-ink-700 bg-ink-900">
      {lang && (
        <div className="border-b border-ink-700 px-4 py-2 text-xs font-medium uppercase tracking-wide text-gray-400">
          {lang}
        </div>
      )}
      <pre className="overflow-x-auto p-4 text-sm leading-relaxed text-gray-100">
        <code>{codeStr}</code>
      </pre>
    </div>
  )
}