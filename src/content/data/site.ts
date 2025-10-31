import { SiteContent } from '../types'

export const siteContent: SiteContent = {
  name: 'Aurora Labs',
  navigation: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Contact', href: '/contact' },
  ],
  footer: {
    tagline: 'Crafting thoughtful digital products for forward-thinking brands.',
    legalText: 'Aurora Labs. All rights reserved.',
  },
}
