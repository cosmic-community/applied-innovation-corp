import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink-900 text-white">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-900/40 via-ink-900 to-ink-900" />
      <div className="container-default relative py-24 sm:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full border border-brand-400/40 bg-brand-500/10 px-4 py-1.5 text-sm font-medium text-brand-200">
            AI Operations &amp; ProofOps
          </span>
          <h1 className="mt-6 text-4xl font-extrabold leading-tight sm:text-6xl">
            AIC turns AI experiments into{' '}
            <span className="text-brand-400">measurable business operations</span>
          </h1>
          <p className="mt-6 text-lg text-gray-300">
            We help SMBs and mid-market companies operationalize AI — identifying
            high-value workflows, automating repeatable work, installing governance
            controls, and proving measurable ROI with evidence.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/pricing"
              className="rounded-lg bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
            >
              View Pricing
            </Link>
            <Link
              href="/services"
              className="rounded-lg border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}