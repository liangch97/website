import { Testimonial } from '@/components/Testimonials'

interface FeatureItem {
  title: string
  description: string
  icon: string
}

interface PricingTierItem {
  name: string
  price: string
  description: string
  features: string[]
  isPopular?: boolean
}

export const homeFeatures: FeatureItem[] = [
  {
    title: 'Strategy first',
    description: 'We partner closely to understand your goals and craft a digital roadmap that accelerates growth.',
    icon: '🎯',
  },
  {
    title: 'Pixel-perfect experiences',
    description: 'Design systems, responsive layouts, and polished interactions that delight on every device.',
    icon: '✨',
  },
  {
    title: 'Modern engineering',
    description: 'Accessible, performant applications built with the latest frameworks and best practices.',
    icon: '⚙️',
  },
  {
    title: 'Lifecycle support',
    description: 'Continuous optimization, analytics, and iteration to keep your product ahead of the curve.',
    icon: '🚀',
  },
]

export const services: FeatureItem[] = [
  {
    title: 'Product discovery',
    description: 'Workshops, user research, and prototyping to validate ideas and align stakeholders.',
    icon: '🔍',
  },
  {
    title: 'Experience design',
    description: 'CX strategy, wireframes, and user testing all centered on inclusive, accessible experiences.',
    icon: '💡',
  },
  {
    title: 'Full-stack development',
    description: 'From headless CMS to custom APIs and front-end interfaces, we ship resilient products.',
    icon: '🛠️',
  },
  {
    title: 'Optimization & growth',
    description: 'Data-driven experiments, SEO, and performance tuning to maximize engagement.',
    icon: '📈',
  },
]

export const testimonials: Testimonial[] = [
  {
    name: 'Maya Chen',
    role: 'VP of Digital',
    company: 'Northwind Retail',
    content: 'Aurora Labs transformed our legacy platform into a modern experience. Launch day was seamless, and customer engagement is up 40%.',
  },
  {
    name: 'Carlos Rivera',
    role: 'Founder',
    company: 'Sunrise Health',
    content: 'The team helped us launch an MVP in record time. Their focus on accessibility made our platform more inclusive for patients.',
  },
  {
    name: 'Emma Hart',
    role: 'Director of Product',
    company: 'Brightline Fintech',
    content: 'From strategy to launch, Aurora Labs felt like an extension of our in-house team. Their craft and collaboration are unmatched.',
  },
]

export const pricingTiers: PricingTierItem[] = [
  {
    name: 'Starter',
    price: '$4,500',
    description: 'Perfect for early concepts and quick experiments.',
    features: ['Discovery workshop', 'UI kit foundation', 'Accessible landing page', 'Analytics setup'],
  },
  {
    name: 'Growth',
    price: '$9,800',
    description: 'Launch-ready experience with custom integrations.',
    features: ['Full product strategy', 'Design system foundations', 'CMS integration', 'Quality assurance suite'],
    isPopular: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'Tailored programs for complex organizations.',
    features: ['Dedicated squad', 'Multi-channel experiences', 'Compliance & security reviews', 'Ongoing optimization'],
  },
]
