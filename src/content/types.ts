export type BackgroundStyle = 'default' | 'gradient'

export interface NavigationLink {
  label: string
  href: string
}

export interface CallToAction {
  label: string
  href: string
}

export interface HeroContent {
  title: string
  subtitle: string
  backgroundStyle?: BackgroundStyle
  primaryCta?: CallToAction
  secondaryCta?: CallToAction
}

export interface FeatureItem {
  title: string
  description: string
  icon: string
}

export interface FeaturesSectionContent {
  heading: string
  subheading?: string
  items: FeatureItem[]
}

export interface TestimonialContent {
  name: string
  role: string
  company: string
  content: string
  avatarUrl?: string
}

export interface TestimonialsSectionContent {
  heading: string
  items: TestimonialContent[]
}

export interface PricingTierContent {
  name: string
  price: string
  description: string
  features: string[]
  isPopular?: boolean
}

export interface PricingSectionContent {
  heading: string
  subheading?: string
  tiers: PricingTierContent[]
}

export interface PageMetadata {
  title: string
  description: string
}

export interface ContactInfoBlock {
  label: string
  value: string
}

export interface ContactDetailsContent {
  heading: string
  description: string
  emailLinkLabel: string
  emailAddress: string
  address: ContactInfoBlock
  officeHours: ContactInfoBlock
}

export interface HomePageContent {
  metadata: PageMetadata
  hero: HeroContent
  features: FeaturesSectionContent
  testimonials: TestimonialsSectionContent
}

export interface AboutPageContent {
  metadata: PageMetadata
  hero: HeroContent
  values: FeaturesSectionContent
  culture: FeaturesSectionContent
}

export interface ServicesPageContent {
  metadata: PageMetadata
  hero: HeroContent
  offerings: FeaturesSectionContent
  pricing: PricingSectionContent
}

export interface ContactPageContent {
  metadata: PageMetadata
  hero: HeroContent
  details: ContactDetailsContent
}

export interface SiteFooterContent {
  tagline: string
  legalText: string
}

export interface SiteContent {
  name: string
  navigation: NavigationLink[]
  footer: SiteFooterContent
}
