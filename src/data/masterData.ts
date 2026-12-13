import { categoryMeta } from '@/data/products'
import {
  uniformColors as defaultUniformColors,
  uniformDeadlines as defaultUniformDeadlines,
  type UniformColorOption,
} from '@/data/uniformOptions'

export interface MasterCategory {
  id: string
  label: string
  description: string
  ctaLabel: string
  image: string
}

export type BadgeTone = 'gold' | 'navy' | 'soga' | 'success'

export interface MasterBadge {
  id: string
  label: string
  tone: BadgeTone
}

export interface MasterData {
  categories: MasterCategory[]
  badges: MasterBadge[]
  sizePresets: string[]
  clientTypes: string[]
  uniformColors: UniformColorOption[]
  uniformDeadlines: { id: string; label: string }[]
}

export const defaultMasterData: MasterData = {
  categories: [
    {
      id: 'daster',
      label: categoryMeta.daster.label,
      description: categoryMeta.daster.description,
      ctaLabel: categoryMeta.daster.ctaLabel,
      image: categoryMeta.daster.image,
    },
    {
      id: 'gamis',
      label: categoryMeta.gamis.label,
      description: categoryMeta.gamis.description,
      ctaLabel: categoryMeta.gamis.ctaLabel,
      image: categoryMeta.gamis.image,
    },
    {
      id: 'mukena',
      label: categoryMeta.mukena.label,
      description: categoryMeta.mukena.description,
      ctaLabel: categoryMeta.mukena.ctaLabel,
      image: categoryMeta.mukena.image,
    },
  ],
  badges: [
    { id: 'best-seller', label: 'Best Seller', tone: 'gold' },
    { id: 'new', label: 'New Arrival', tone: 'navy' },
  ],
  sizePresets: ['S', 'M', 'L', 'XL', 'XXL', 'All Size'],
  clientTypes: [
    'Perusahaan Swasta',
    'Instansi Pemerintah',
    'Institusi Pendidikan',
    'Komunitas & Organisasi',
    'Perhotelan & Hospitality',
    'UMKM & Koperasi',
  ],
  uniformColors: defaultUniformColors,
  uniformDeadlines: defaultUniformDeadlines,
}

export function getBadgeClassName(tone: BadgeTone): string {
  switch (tone) {
    case 'navy':
      return 'badge bg-navy-800 text-gold-300'
    case 'soga':
      return 'badge bg-soga-500 text-cream-50'
    case 'success':
      return 'badge bg-status-success text-white'
    case 'gold':
    default:
      return 'badge bg-gold-100 text-soga-700'
  }
}
