export interface FaqItem {
  id: string
  question: string
  answer: string
}

export interface FaqCategory {
  id: string
  label: string
  items: FaqItem[]
}

// These are CMS-managed FAQ groups, kept empty until content is added in the CMS.
export const faqData: FaqCategory[] = [
  { id: 'retail', label: 'Belanja', items: [] },
  { id: 'custom', label: 'Seragam', items: [] },
]
