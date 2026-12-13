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

export function trackEvent<T extends AnalyticsEventName>(
  event: T,
  payload?: AnalyticsPayload[T]
): void {
  console.info(`[Analytics] ${event}`, payload ?? {})
}
