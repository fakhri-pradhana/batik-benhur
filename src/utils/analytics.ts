export type AnalyticsEventName =
  | 'click_shopee'
  | 'configurator_started'
  | 'configurator_changed'
  | 'whatsapp_inquiry_clicked'

export interface AnalyticsPayload {
  click_shopee: { placement: string; product_id: string }
  configurator_started: Record<string, never>
  configurator_changed: { field: string }
  whatsapp_inquiry_clicked: { source: string }
}

declare global {
  interface Window {
    dataLayer?: IArguments[]
    gtag?: (...args: unknown[]) => void
  }
}

let analyticsInitialized = false

export function initializeAnalytics(): void {
  const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim()
  if (!measurementId || !/^G-[A-Z0-9]+$/i.test(measurementId) || analyticsInitialized) return

  analyticsInitialized = true
  window.dataLayer = window.dataLayer || []
  window.gtag = function () {
    window.dataLayer?.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', measurementId)

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`
  script.dataset.ga4 = measurementId
  document.head.appendChild(script)
}

export function trackEvent<T extends AnalyticsEventName>(
  event: T,
  payload?: AnalyticsPayload[T]
): void {
  if (window.gtag) {
    window.gtag('event', event, payload ?? {})
  } else if (import.meta.env.DEV) {
    console.info(`[Analytics] ${event}`, payload ?? {})
  }
}
