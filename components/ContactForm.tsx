'use client'

import { FormEvent, useState } from 'react'

interface FormData {
  name: string
  email: string
  subject: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  subject?: string
  message?: string
}

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required'
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required'
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSubmitStatus('idle')

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)

    try {
      await new Promise((resolve) => setTimeout(resolve, 600))

      console.log('Form submission:', formData)

      setSubmitStatus('success')
      setFormData({ name: '', email: '', subject: '', message: '' })
      setErrors({})
    } catch (error) {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (field: keyof FormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { value } = e.target
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-label="Contact form"
      style={{
        display: 'grid',
        gap: 'var(--spacing-md)',
      }}
    >
      <div>
        <label
          htmlFor="name"
          style={{
            display: 'block',
            marginBottom: 'var(--spacing-xs)',
            fontWeight: 500,
            color: 'var(--color-gray-700)',
          }}
        >
          Name <span aria-label="required">*</span>
        </label>
        <input
          id="name"
          type="text"
          value={formData.name}
          onChange={handleChange('name')}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? 'name-error' : undefined}
          required
          style={{
            width: '100%',
            padding: '0.75rem',
            border: `1px solid ${errors.name ? 'var(--color-error)' : 'var(--color-gray-300)'}`,
            borderRadius: 'var(--border-radius)',
            fontSize: '1rem',
          }}
        />
        {errors.name && (
          <p id="name-error" role="alert" style={{ color: 'var(--color-error)', fontSize: '0.875rem', marginTop: '0.25rem' }}>
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="email"
          style={{
            display: 'block',
            marginBottom: 'var(--spacing-xs)',
            fontWeight: 500,
            color: 'var(--color-gray-700)',
          }}
        >
          Email <span aria-label="required">*</span>
        </label>
        <input
          id="email"
          type="email"
          value={formData.email}
          onChange={handleChange('email')}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'email-error' : undefined}
          required
          style={{
            width: '100%',
            padding: '0.75rem',
            border: `1px solid ${errors.email ? 'var(--color-error)' : 'var(--color-gray-300)'}`,
            borderRadius: 'var(--border-radius)',
            fontSize: '1rem',
          }}
        />
        {errors.email && (
          <p id="email-error" role="alert" style={{ color: 'var(--color-error)', fontSize: '0.875rem', marginTop: '0.25rem' }}>
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="subject"
          style={{
            display: 'block',
            marginBottom: 'var(--spacing-xs)',
            fontWeight: 500,
            color: 'var(--color-gray-700)',
          }}
        >
          Subject <span aria-label="required">*</span>
        </label>
        <input
          id="subject"
          type="text"
          value={formData.subject}
          onChange={handleChange('subject')}
          aria-invalid={!!errors.subject}
          aria-describedby={errors.subject ? 'subject-error' : undefined}
          required
          style={{
            width: '100%',
            padding: '0.75rem',
            border: `1px solid ${errors.subject ? 'var(--color-error)' : 'var(--color-gray-300)'}`,
            borderRadius: 'var(--border-radius)',
            fontSize: '1rem',
          }}
        />
        {errors.subject && (
          <p id="subject-error" role="alert" style={{ color: 'var(--color-error)', fontSize: '0.875rem', marginTop: '0.25rem' }}>
            {errors.subject}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="message"
          style={{
            display: 'block',
            marginBottom: 'var(--spacing-xs)',
            fontWeight: 500,
            color: 'var(--color-gray-700)',
          }}
        >
          Message <span aria-label="required">*</span>
        </label>
        <textarea
          id="message"
          rows={5}
          value={formData.message}
          onChange={handleChange('message')}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'message-error' : undefined}
          required
          style={{
            width: '100%',
            padding: '0.75rem',
            border: `1px solid ${errors.message ? 'var(--color-error)' : 'var(--color-gray-300)'}`,
            borderRadius: 'var(--border-radius)',
            fontSize: '1rem',
            fontFamily: 'inherit',
          }}
        />
        {errors.message && (
          <p id="message-error" role="alert" style={{ color: 'var(--color-error)', fontSize: '0.875rem', marginTop: '0.25rem' }}>
            {errors.message}
          </p>
        )}
      </div>

      {submitStatus === 'success' && (
        <div
          role="status"
          style={{
            padding: 'var(--spacing-md)',
            background: 'var(--color-success)',
            color: '#ffffff',
            borderRadius: 'var(--border-radius)',
          }}
        >
          Thank you for your message! We&apos;ll get back to you soon.
        </div>
      )}

      {submitStatus === 'error' && (
        <div
          role="alert"
          style={{
            padding: 'var(--spacing-md)',
            background: 'var(--color-error)',
            color: '#ffffff',
            borderRadius: 'var(--border-radius)',
          }}
        >
          Something went wrong. Please try again.
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        style={{
          padding: '0.75rem 1.5rem',
          background: isSubmitting ? 'var(--color-gray-300)' : 'var(--color-primary)',
          color: '#ffffff',
          border: 'none',
          borderRadius: 'var(--border-radius)',
          fontWeight: 600,
          fontSize: '1rem',
          cursor: isSubmitting ? 'not-allowed' : 'pointer',
        }}
      >
        {isSubmitting ? 'Sending...' : 'Send Message'}
      </button>
    </form>
  )
}
