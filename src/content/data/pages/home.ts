import { HomePageContent } from '../../types'
import { homeFeatures, testimonials } from '../collections'

export const homePageContent: HomePageContent = {
  metadata: {
    title: 'Home',
    description: 'Aurora Labs crafts accessible, performant digital experiences for forward-thinking teams.',
  },
  hero: {
    title: 'Build digital products your customers will love',
    subtitle: 'Aurora Labs partners with forward-thinking teams to craft accessible, performant experiences that drive growth.',
    backgroundStyle: 'gradient',
    primaryCta: {
      label: 'Get started',
      href: '/contact',
    },
    secondaryCta: {
      label: 'Learn more',
      href: '/about',
    },
  },
  features: {
    heading: 'Why teams choose Aurora Labs',
    subheading: 'We bring clarity, craft, and continuous improvement to every engagement.',
    items: homeFeatures,
  },
  testimonials: {
    heading: 'What our clients say',
    items: testimonials,
  },
}
