# Applied Innovation Corp

![App Preview](https://imgix.cosmicjs.com/37f0db50-6bcf-11f1-8dfe-457508ece1b8-autopilot-photo-1510511459019-5dda7724fd87-1781867316591.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

**AIC turns AI experiments into measurable business operations.**

A modern, fully responsive company website and documentation portal for Applied Innovation Corp — an AI Operations & ProofOps company. Built with Next.js 16 and powered by [Cosmic](https://www.cosmicjs.com).

## Features

- 🏠 **Polished marketing homepage** with hero, services, pricing tiers, testimonials, and FAQ
- ⚙️ **Services pages** highlighting AI Operations offerings with outcome bullets
- 💰 **Pricing tiers** with highlighted plan support
- 💬 **Testimonials** with result metrics and client headshots
- ❓ **Searchable, categorized FAQ** section
- 👥 **Team member** profiles with expertise tags and LinkedIn links
- 📈 **Case studies** with challenge/solution/results storytelling
- 📚 **Documentation portal** with sections, articles, and syntax-highlighted code samples
- 🗒️ **Changelog** with version history and change types
- 📱 Fully responsive, accessible, SEO-friendly design

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a35228f5b2ac5cef3df7bfc&clone_repository=6a35241b5b2ac5cef3df7c6e)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a professional services company with services offered, team members (including photos and bios), case studies, and client testimonials.
>
> User instructions: A Company Site/SaaS landing page with features, pricing tiers, FAQ, testimonials, and a documentation site with sections, articles, a changelog, and code samples. The best idea so far is this: AIC is an AI Operations & ProofOps company. AIC helps businesses turn AI from scattered experimentation into safe, repeatable, measurable business operations. Applied Innovation Corp helps SMBs and mid-market companies operationalize AI by identifying high-value workflows, automating repeatable work, installing governance and safety controls, and proving measurable ROI through evidence-backed implementation."

### Code Generation Prompt

> Build a Next.js application for a company website called "Applied Innovation Corp". The content is managed in Cosmic CMS with the following object types: services, pricing-tiers, testimonials, faqs, team-members, case-studies, doc-sections, doc-articles, changelog-entries. Create a beautiful, modern, responsive design with a homepage and pages for each content type.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies used

- [Next.js 16](https://nextjs.org) (App Router)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Cosmic](https://www.cosmicjs.com/docs)

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) or Node.js 18+
- A Cosmic account with a bucket containing the object types listed above

### Installation

1. Clone the repository
2. Install dependencies:

```bash
bun install
```

3. Set environment variables (`COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, `COSMIC_WRITE_KEY`)

4. Run the development server:

```bash
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Cosmic SDK Examples

```typescript
import { cosmic } from '@/lib/cosmic'

// Fetch all services
const { objects: services } = await cosmic.objects
  .find({ type: 'services' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Fetch a single doc article with its section
const { object: article } = await cosmic.objects
  .findOne({ type: 'doc-articles', slug })
  .depth(1)
```

## Cosmic CMS Integration

This app reads content from your Cosmic bucket across 9 object types: `services`, `pricing-tiers`, `testimonials`, `faqs`, `team-members`, `case-studies`, `doc-sections`, `doc-articles`, and `changelog-entries`. All data is fetched server-side using the [Cosmic SDK](https://www.cosmicjs.com/docs) with the `depth` parameter to resolve connected objects.

## Deployment Options

- **Vercel** — Connect your repo and add the environment variables in project settings.
- **Netlify** — Use the Next.js runtime and configure environment variables.

For production, set `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, and `COSMIC_WRITE_KEY` in your hosting platform's dashboard.

<!-- README_END -->