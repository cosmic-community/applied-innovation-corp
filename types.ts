export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface CosmicImage {
  url: string;
  imgix_url: string;
}

export interface Service extends CosmicObject {
  type: 'services';
  metadata: {
    name?: string;
    tagline?: string;
    icon_emoji?: string;
    description?: string;
    outcome_bullets?: string;
    pricing_tier_label?: string;
    featured_image?: CosmicImage;
  };
}

export interface PricingTier extends CosmicObject {
  type: 'pricing-tiers';
  metadata: {
    name?: string;
    price?: string;
    billing_period?: string;
    description?: string;
    features?: string;
    cta_label?: string;
    highlighted?: boolean;
  };
}

export interface Testimonial extends CosmicObject {
  type: 'testimonials';
  metadata: {
    quote?: string;
    client_name?: string;
    role?: string;
    company?: string;
    headshot?: CosmicImage;
    result_metric?: string;
  };
}

export interface Faq extends CosmicObject {
  type: 'faqs';
  metadata: {
    question?: string;
    answer?: string;
    category?: string;
  };
}

export interface TeamMember extends CosmicObject {
  type: 'team-members';
  metadata: {
    name?: string;
    role?: string;
    photo?: CosmicImage;
    bio?: string;
    linkedin_url?: string;
    expertise?: string;
  };
}

export interface CaseStudy extends CosmicObject {
  type: 'case-studies';
  metadata: {
    title?: string;
    client?: string;
    hero_image?: CosmicImage;
    challenge?: string;
    solution?: string;
    results?: string;
    metric_highlights?: string;
    related_service?: Service;
  };
}

export interface DocSection extends CosmicObject {
  type: 'doc-sections';
  metadata: {
    name?: string;
    description?: string;
    icon_emoji?: string;
  };
}

export interface DocArticle extends CosmicObject {
  type: 'doc-articles';
  metadata: {
    title?: string;
    section?: DocSection;
    content?: string;
    code_sample?: string;
    language?: string;
    last_updated?: string;
  };
}

export interface ChangelogEntry extends CosmicObject {
  type: 'changelog-entries';
  metadata: {
    version?: string;
    release_date?: string;
    change_type?: string;
    notes?: string;
  };
}

export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}