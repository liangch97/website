import { ServicesPageContent } from '../../types'
import { servicesList, pricingTiers } from '../collections'

export const servicesPageContent: ServicesPageContent = {
  metadata: {
    title: 'Services',
    description: 'Thoughtful digital services for every stage of the product journey—from discovery to optimization.',
  },
  hero: {
    title: 'Services for every stage of the product journey',
    subtitle:
      'From early concepts to mature platforms, our team brings clarity, design excellence, and technical depth to scale your vision.',
    backgroundStyle: 'gradient',
    primaryCta: {
      label: 'Start a project',
      href: '/contact',
    },
  },
  offerings: {
    heading: 'What we offer',
    subheading: 'Thoughtful solutions tailored to your product, users, and business goals.',
    items: servicesList,
  },
  pricing: {
    heading: 'Choose a plan that works for you',
    subheading: 'Transparent pricing that grows with your ambition.',
    tiers: pricingTiers,
  },
}
