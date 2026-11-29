type EventName =
  | 'property_enquiry_submitted'
  | 'whatsapp_click'
  | 'phone_click'
  | 'email_click'
  | 'contact_form_submitted'
  | 'newsletter_subscribed'
  | 'viewing_requested'

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
    dataLayer?: unknown[]
  }
}

export function track(event: EventName, params: Record<string, unknown> = {}) {
  if (typeof window.gtag === 'function') {
    window.gtag('event', event, params)
  }
  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event, ...params })
  }
  if (import.meta.env.DEV) {
    console.debug('[analytics]', event, params)
  }
}
