import { useRef } from 'react'
import {
  defaultUniformConfig,
  formatUniformWhatsAppMessage,
  uniformGenders,
  uniformMotifs,
  type UniformConfig,
} from '@/data/uniformOptions'
import { useCms } from '@/context/CmsContext'
import { trackEvent } from '@/utils/analytics'
import UniformPreview from '@/components/configurator/UniformPreview'
import UniformSummary from '@/components/configurator/UniformSummary'
import ConfiguratorControls from '@/components/configurator/ConfiguratorControls'

interface UniformConfiguratorProps {
  config: UniformConfig
  onChangeConfig: (next: UniformConfig) => void
}

export default function UniformConfigurator({
  config,
  onChangeConfig,
}: UniformConfiguratorProps) {
  const { data, buildWhatsAppUrl } = useCms()
  const content = data.customUniformPage.configurator
  const colors = data.masterData.uniformColors
  const deadlines = data.masterData.uniformDeadlines
  const startedRef = useRef(false)

  function handleFieldChange<K extends keyof UniformConfig>(
    field: K,
    value: UniformConfig[K]
  ) {
    if (!startedRef.current) {
      startedRef.current = true
      trackEvent('configurator_started', {})
    }
    trackEvent('configurator_changed', { field })
    onChangeConfig({ ...config, [field]: value })
  }

  function handleReset() {
    onChangeConfig(defaultUniformConfig)
  }

  function handleSubmitWhatsApp() {
    const message = formatUniformWhatsAppMessage(config, colors)
    const url = buildWhatsAppUrl(message)
    trackEvent('whatsapp_inquiry_clicked', { source: 'uniform_configurator' })
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const genderLabel =
    uniformGenders.find((g) => g.id === config.gender)?.label ?? config.gender
  const motifLabel =
    uniformMotifs.find((m) => m.id === config.motifId)?.label ?? config.motifId
  const colorLabel =
    colors.find((c) => c.id === config.colorId)?.label ?? config.colorId

  return (
    <section id="konfigurator" className="section-padding" aria-label="Konfigurator Seragam">
      <div className="section-container">
        <div className="text-center max-w-2xl mx-auto mb-8 lg:mb-10">
          <span className="font-sans bb-eyebrow mb-3 inline-block">Konfigurator Interaktif</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-navy-900 mb-3">
            {content.title}
          </h2>
          <p className="font-sans text-base text-ink-muted leading-relaxed">
            {content.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Preview: compact sticky bar on mobile, full sticky column on desktop */}
          <div className="lg:col-span-5 min-w-0 sticky top-16 lg:top-24 z-20 bg-cream-50/95 backdrop-blur-sm py-2 lg:py-0 border-b border-cream-200 lg:border-b-0">
            <UniformPreview
              config={config}
              colors={colors}
              disclaimer={content.disclaimer}
              compactOnMobile
            />

            {/* Compact mobile live badge */}
            <div className="flex items-center justify-between gap-2 mt-2 px-1 lg:hidden">
              <p className="font-sans text-xs font-medium text-navy-800 truncate">
                {genderLabel} · Motif {motifLabel} · {colorLabel} · {config.quantity} pcs
              </p>
              <a
                href="#konfigurator-ringkasan"
                className="font-sans text-xs font-semibold text-soga-500 whitespace-nowrap"
              >
                Kirim WA ↓
              </a>
            </div>

            {/* Desktop summary */}
            <div className="hidden lg:block">
              <UniformSummary
                config={config}
                colors={colors}
                submitText={content.submitText}
                resetText={content.resetText}
                onReset={handleReset}
                onSubmitWhatsApp={handleSubmitWhatsApp}
              />
            </div>
          </div>

          {/* Controls */}
          <div className="lg:col-span-7 min-w-0 bb-card p-5 sm:p-8">
            <ConfiguratorControls
              config={config}
              colors={colors}
              deadlines={deadlines}
              onChange={handleFieldChange}
            />
          </div>

          {/* Mobile summary & CTA below controls */}
          <div id="konfigurator-ringkasan" className="lg:hidden min-w-0 bb-card p-5">
            {content.disclaimer && (
              <p className="font-sans text-xs text-ink-muted mb-3 leading-relaxed">
                {content.disclaimer}
              </p>
            )}
            <UniformSummary
              config={config}
              colors={colors}
              submitText={content.submitText}
              resetText={content.resetText}
              onReset={handleReset}
              onSubmitWhatsApp={handleSubmitWhatsApp}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
