import { ContactPageContent } from '../../types'

export const contactPageContent: ContactPageContent = {
  metadata: {
    title: 'Contact',
    description: 'Connect with Aurora Labs to discuss your next project or partnership opportunity.',
  },
  hero: {
    title: "Let's build what's next together",
    subtitle: "Share your project goals and we'll schedule a consultation to explore the possibilities.",
    secondaryCta: {
      label: 'Call us at +1 (555) 123-4567',
      href: 'tel:+15551234567',
    },
  },
  details: {
    heading: 'Tell us about your project',
    description: 'Complete the form and we’ll reach out within two business days. Prefer email? Contact us at',
    emailLinkLabel: 'hello@auroralabs.com',
    emailAddress: 'hello@auroralabs.com',
    address: {
      label: 'Headquarters',
      value: '1400 Market Street, Suite 200\nSan Francisco, CA 94103',
    },
    officeHours: {
      label: 'Office hours',
      value: 'Monday to Friday · 9am – 6pm PT',
    },
  },
}
