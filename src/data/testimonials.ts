export interface Testimonial {
  id: string
  name: string
  role: string
  type: 'retail' | 'custom'
  rating: number
  text: string
  avatar: string
}

// Customer testimonials are loaded from the CMS database.
export const testimonials: Testimonial[] = []
