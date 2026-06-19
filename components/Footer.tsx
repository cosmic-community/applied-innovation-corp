import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-ink-900 text-gray-300">
      <div className="container-default py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <div className="mb-3 flex items-center gap-2 font-extrabold text-white">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600">
                A
              </span>
              AIC
            </div>
            <p className="text-sm text-gray-400">
              AIC turns AI experiments into measurable business operations.
            </p>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold text-white">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/services" className="hover:text-white">Services</Link></li>
              <li><Link href="/pricing" className="hover:text-white">Pricing</Link></li>
              <li><Link href="/team" className="hover:text-white">Team</Link></li>
              <li><Link href="/case-studies" className="hover:text-white">Case Studies</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold text-white">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/docs" className="hover:text-white">Documentation</Link></li>
              <li><Link href="/changelog" className="hover:text-white">Changelog</Link></li>
              <li><Link href="/faq" className="hover:text-white">FAQ</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold text-white">Get Started</h4>
            <p className="mb-3 text-sm text-gray-400">
              Ready to operationalize AI safely?
            </p>
            <Link
              href="/pricing"
              className="inline-block rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
            >
              View Pricing
            </Link>
          </div>
        </div>
        <div className="mt-10 border-t border-ink-700 pt-6 text-sm text-gray-500">
          © {new Date().getFullYear()} Applied Innovation Corp. All rights reserved.
        </div>
      </div>
    </footer>
  )
}