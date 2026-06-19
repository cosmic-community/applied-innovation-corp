import { createBucketClient } from '@cosmicjs/sdk'
import type {
  Service,
  PricingTier,
  Testimonial,
  Faq,
  TeamMember,
  CaseStudy,
  DocSection,
  DocArticle,
  ChangelogEntry,
} from '@/types'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error
}

export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return ''
  if (typeof field === 'string') return field
  if (typeof field === 'number' || typeof field === 'boolean') return String(field)
  if (typeof field === 'object' && field !== null && 'value' in field) {
    return String((field as { value: unknown }).value)
  }
  if (typeof field === 'object' && field !== null && 'key' in field) {
    return String((field as { key: unknown }).key)
  }
  return ''
}

export async function getServices(): Promise<Service[]> {
  try {
    const res = await cosmic.objects
      .find({ type: 'services' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    return res.objects as Service[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch services')
  }
}

export async function getService(slug: string): Promise<Service | null> {
  try {
    const res = await cosmic.objects.findOne({ type: 'services', slug }).depth(1)
    return res.object as Service
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw new Error('Failed to fetch service')
  }
}

export async function getPricingTiers(): Promise<PricingTier[]> {
  try {
    const res = await cosmic.objects
      .find({ type: 'pricing-tiers' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    return res.objects as PricingTier[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch pricing tiers')
  }
}

export async function getTestimonials(): Promise<Testimonial[]> {
  try {
    const res = await cosmic.objects
      .find({ type: 'testimonials' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    return res.objects as Testimonial[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch testimonials')
  }
}

export async function getFaqs(): Promise<Faq[]> {
  try {
    const res = await cosmic.objects
      .find({ type: 'faqs' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    return res.objects as Faq[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch faqs')
  }
}

export async function getTeamMembers(): Promise<TeamMember[]> {
  try {
    const res = await cosmic.objects
      .find({ type: 'team-members' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    return res.objects as TeamMember[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch team members')
  }
}

export async function getCaseStudies(): Promise<CaseStudy[]> {
  try {
    const res = await cosmic.objects
      .find({ type: 'case-studies' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    return res.objects as CaseStudy[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch case studies')
  }
}

export async function getCaseStudy(slug: string): Promise<CaseStudy | null> {
  try {
    const res = await cosmic.objects.findOne({ type: 'case-studies', slug }).depth(1)
    return res.object as CaseStudy
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw new Error('Failed to fetch case study')
  }
}

export async function getDocSections(): Promise<DocSection[]> {
  try {
    const res = await cosmic.objects
      .find({ type: 'doc-sections' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    return res.objects as DocSection[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch doc sections')
  }
}

export async function getDocArticles(): Promise<DocArticle[]> {
  try {
    const res = await cosmic.objects
      .find({ type: 'doc-articles' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    return res.objects as DocArticle[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch doc articles')
  }
}

export async function getDocArticle(slug: string): Promise<DocArticle | null> {
  try {
    const res = await cosmic.objects.findOne({ type: 'doc-articles', slug }).depth(1)
    return res.object as DocArticle
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw new Error('Failed to fetch doc article')
  }
}

export async function getChangelogEntries(): Promise<ChangelogEntry[]> {
  try {
    const res = await cosmic.objects
      .find({ type: 'changelog-entries' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    const entries = res.objects as ChangelogEntry[]
    return entries.sort((a, b) => {
      const dateA = new Date(a.metadata?.release_date || '').getTime()
      const dateB = new Date(b.metadata?.release_date || '').getTime()
      return dateB - dateA
    })
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch changelog entries')
  }
}