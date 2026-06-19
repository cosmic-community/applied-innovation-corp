'use client'

import { useState } from 'react'
import type { Faq } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  const [openId, setOpenId] = useState<string | null>(null)

  if (!faqs || faqs.length === 0) {
    return <p className="text-ink-700">No FAQs available.</p>
  }

  return (
    <div className="divide-y divide-gray-200 rounded-2xl border border-gray-200 bg-white">
      {faqs.map((faq) => {
        const isOpen = openId === faq.id
        const question = getMetafieldValue(faq.metadata?.question) || faq.title
        const answer = getMetafieldValue(faq.metadata?.answer)
        return (
          <div key={faq.id}>
            <button
              onClick={() => setOpenId(isOpen ? null : faq.id)}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
            >
              <span className="font-semibold text-ink-900">{question}</span>
              <span
                className={`text-brand-600 transition-transform ${isOpen ? 'rotate-45' : ''}`}
              >
                +
              </span>
            </button>
            {isOpen && (
              <div className="px-6 pb-5 text-sm leading-relaxed text-ink-700">
                {answer}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}