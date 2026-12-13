import { RotateCcw, MessageCircle } from 'lucide-react'
import {
  uniformGenders,
  uniformSleeves,
  uniformCollars,
  uniformPockets,
  uniformFits,
  uniformMotifs,
  uniformColors,
  type UniformConfig,
  type UniformColorOption,
} from '@/data/uniformOptions'

interface UniformSummaryProps {
  config: UniformConfig
  colors?: UniformColorOption[]
  submitText: string
  resetText: string
  onReset: () => void
  onSubmitWhatsApp: () => void
}

export default function UniformSummary({
  config,
  colors = uniformColors,
  submitText,
  resetText,
  onReset,
  onSubmitWhatsApp,
}: UniformSummaryProps) {
  const chips = [
    uniformGenders.find((g) => g.id === config.gender)?.label ?? config.gender,
    `Lengan ${uniformSleeves.find((s) => s.id === config.sleeve)?.label ?? config.sleeve}`,
    `Kerah ${uniformCollars.find((c) => c.id === config.collar)?.label ?? config.collar}`,
    `Saku: ${uniformPockets.find((p) => p.id === config.pocket)?.label ?? config.pocket}`,
    `Potongan ${uniformFits.find((f) => f.id === config.fit)?.label ?? config.fit}`,
    `Motif ${uniformMotifs.find((m) => m.id === config.motifId)?.label ?? config.motifId}`,
    `Warna ${colors.find((c) => c.id === config.colorId)?.label ?? config.colorId}`,
    `Logo: ${config.logo ? 'Ya' : 'Tidak'}`,
    `${config.quantity} pcs`,
    `Target: ${config.deadline}`,
  ]

  return (
    <div className="space-y-4 mt-4">
      <div className="flex flex-wrap gap-1.5" aria-label="Ringkasan spesifikasi seragam">
        {chips.map((chip) => (
          <span
            key={chip}
            className="font-sans text-xs font-medium px-3 py-1 rounded-full bg-white border border-cream-200 text-navy-900"
          >
            {chip}
          </span>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <button
          type="button"
          onClick={onSubmitWhatsApp}
          className="btn-primary flex-1"
        >
          <MessageCircle size={17} aria-hidden="true" />
          {submitText}
        </button>
        <button
          type="button"
          onClick={onReset}
          className="btn-secondary"
        >
          <RotateCcw size={15} aria-hidden="true" />
          {resetText}
        </button>
      </div>
    </div>
  )
}
