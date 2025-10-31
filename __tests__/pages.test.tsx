import { render, screen } from '@testing-library/react'
import HomePage from '@/app/page'
import AboutPage from '@/app/about/page'
import ServicesPage from '@/app/services/page'
import ContactPage from '@/app/contact/page'

describe('Home Page', () => {
  it('renders hero section with title and CTA buttons', () => {
    render(<HomePage />)
    
    expect(screen.getByText(/build digital products your customers will love/i)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /get started/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /learn more/i })).toBeInTheDocument()
  })

  it('renders features section', () => {
    render(<HomePage />)
    
    expect(screen.getByText(/why teams choose aurora labs/i)).toBeInTheDocument()
    expect(screen.getByText(/strategy first/i)).toBeInTheDocument()
    expect(screen.getByText(/pixel-perfect experiences/i)).toBeInTheDocument()
  })

  it('renders testimonials section', () => {
    render(<HomePage />)
    
    expect(screen.getByText(/what our clients say/i)).toBeInTheDocument()
    expect(screen.getByText(/maya chen/i)).toBeInTheDocument()
  })
})

describe('About Page', () => {
  it('renders hero section', () => {
    render(<AboutPage />)
    
    expect(screen.getByText(/multidisciplinary team shipping modern experiences/i)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /view our services/i })).toBeInTheDocument()
  })

  it('renders guiding principles section', () => {
    render(<AboutPage />)
    
    expect(screen.getByText(/our guiding principles/i)).toBeInTheDocument()
    expect(screen.getByText(/research obsessed/i)).toBeInTheDocument()
    expect(screen.getByText(/inclusive by default/i)).toBeInTheDocument()
  })

  it('renders culture section', () => {
    render(<AboutPage />)
    
    expect(screen.getByText(/how we operate/i)).toBeInTheDocument()
    expect(screen.getByText(/distributed and diverse/i)).toBeInTheDocument()
  })
})

describe('Services Page', () => {
  it('renders hero section', () => {
    render(<ServicesPage />)
    
    expect(screen.getByText(/services for every stage of the product journey/i)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /start a project/i })).toBeInTheDocument()
  })

  it('renders services section', () => {
    render(<ServicesPage />)
    
    expect(screen.getByText(/what we offer/i)).toBeInTheDocument()
    expect(screen.getByText(/product discovery/i)).toBeInTheDocument()
    expect(screen.getByText(/full-stack development/i)).toBeInTheDocument()
  })

  it('renders pricing section with tiers', () => {
    render(<ServicesPage />)
    
    expect(screen.getByText(/choose a plan that works for you/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/starter plan/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/growth plan/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/enterprise plan/i)).toBeInTheDocument()
  })

  it('highlights popular pricing tier', () => {
    render(<ServicesPage />)
    
    expect(screen.getByText(/most popular/i)).toBeInTheDocument()
  })
})

describe('Contact Page', () => {
  it('renders hero section', () => {
    render(<ContactPage />)
    
    expect(screen.getByText(/let's build what's next together/i)).toBeInTheDocument()
  })

  it('renders contact form section', () => {
    render(<ContactPage />)
    
    expect(screen.getByRole('heading', { name: /tell us about your project/i })).toBeInTheDocument()
    expect(screen.getByLabelText(/name/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
  })

  it('renders contact information', () => {
    render(<ContactPage />)
    
    expect(screen.getByText(/headquarters/i)).toBeInTheDocument()
    expect(screen.getByText(/1400 market street/i)).toBeInTheDocument()
    expect(screen.getByText(/office hours/i)).toBeInTheDocument()
  })

  it('includes email link', () => {
    render(<ContactPage />)
    
    const emailLink = screen.getByRole('link', { name: /hello@auroralabs.com/i })
    expect(emailLink).toHaveAttribute('href', 'mailto:hello@auroralabs.com')
  })
})
