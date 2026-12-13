import {
  uniformGenders,
  uniformSleeves,
  uniformCollars,
  uniformPockets,
  uniformFits,
  uniformMotifs,
  uniformColors,
  uniformDeadlines,
  type UniformConfig,
  type UniformColorOption,
} from '@/data/uniformOptions'

interface ConfiguratorControlsProps {
  config: UniformConfig
  colors?: UniformColorOption[]
  deadlines?: { id: string; label: string }[]
  onChange: <K extends keyof UniformConfig>(field: K, value: UniformConfig[K]) => void
}

function OptionButton({
  selected,
  onClick,
  children,
}: {
  selected: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`min-h-[44px] px-4 rounded-full font-sans text-sm font-semibold border transition-colors ${
        selected
          ? 'bg-navy-800 text-cream-100 border-navy-800'
          : 'bg-white text-navy-900 border-cream-200 hover:border-navy-500 hover:bg-navy-50'
      }`}
    >
      {children}
    </button>
  )
}

export default function ConfiguratorControls({
  config,
  colors = uniformColors,
  deadlines = uniformDeadlines,
  onChange,
}: ConfiguratorControlsProps) {
  function adjustQty(delta: number) {
    onChange('quantity', Math.max(1, config.quantity + delta))
  }

  return (
    <div className="space-y-6">
      {/* Model & Potongan */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <p className="font-sans text-sm font-semibold text-navy-900 mb-2">Model</p>
          <div className="flex flex-wrap gap-2">
            {uniformGenders.map((g) => (
              <OptionButton
                key={g.id}
                selected={config.gender === g.id}
                onClick={() => onChange('gender', g.id)}
              >
                {g.label}
              </OptionButton>
            ))}
          </div>
        </div>

        <div>
          <p className="font-sans text-sm font-semibold text-navy-900 mb-2">Potongan</p>
          <div className="flex flex-wrap gap-2">
            {uniformFits.map((f) => (
              <OptionButton
                key={f.id}
                selected={config.fit === f.id}
                onClick={() => onChange('fit', f.id)}
              >
                {f.label}
              </OptionButton>
            ))}
          </div>
        </div>
      </div>

      {/* Lengan */}
      <div>
        <p className="font-sans text-sm font-semibold text-navy-900 mb-2">Lengan</p>
        <div className="flex flex-wrap gap-2">
          {uniformSleeves.map((s) => (
            <OptionButton
              key={s.id}
              selected={config.sleeve === s.id}
              onClick={() => onChange('sleeve', s.id)}
            >
              {s.label}
            </OptionButton>
          ))}
        </div>
      </div>

      {/* Kerah */}
      <div>
        <p className="font-sans text-sm font-semibold text-navy-900 mb-2">Kerah</p>
        <div className="flex flex-wrap gap-2">
          {uniformCollars.map((c) => (
            <OptionButton
              key={c.id}
              selected={config.collar === c.id}
              onClick={() => onChange('collar', c.id)}
            >
              {c.label}
            </OptionButton>
          ))}
        </div>
      </div>

      {/* Saku Dada & Logo */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <p className="font-sans text-sm font-semibold text-navy-900 mb-2">Saku Dada</p>
          <div className="flex flex-wrap gap-2">
            {uniformPockets.map((p) => (
              <OptionButton
                key={p.id}
                selected={config.pocket === p.id}
                onClick={() => onChange('pocket', p.id)}
              >
                {p.label}
              </OptionButton>
            ))}
          </div>
        </div>

        <div>
          <p className="font-sans text-sm font-semibold text-navy-900 mb-2">Logo Dada Kiri</p>
          <div className="flex flex-wrap gap-2">
            <OptionButton
              selected={config.logo}
              onClick={() => onChange('logo', true)}
            >
              Pakai Logo
            </OptionButton>
            <OptionButton
              selected={!config.logo}
              onClick={() => onChange('logo', false)}
            >
              Tanpa Logo
            </OptionButton>
          </div>
        </div>
      </div>

      {/* Motif */}
      <div>
        <p className="font-sans text-sm font-semibold text-navy-900 mb-2">Motif</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {uniformMotifs.map((m) => {
            const selected = config.motifId === m.id
            return (
              <button
                key={m.id}
                type="button"
                aria-pressed={selected}
                onClick={() => onChange('motifId', m.id)}
                className={`min-h-[52px] px-3 py-2 rounded-xl border text-left transition-colors ${
                  selected
                    ? 'bg-navy-800 text-cream-100 border-navy-800'
                    : 'bg-white text-navy-900 border-cream-200 hover:border-navy-500'
                }`}
              >
                <span className="block font-sans text-sm font-semibold">{m.label}</span>
                <span
                  className={`block font-sans text-[11px] ${
                    selected ? 'text-gold-300' : 'text-ink-muted'
                  }`}
                >
                  {m.description}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Warna Dasar */}
      <div>
        <p className="font-sans text-sm font-semibold text-navy-900 mb-2">Warna Dasar</p>
        <div className="flex flex-wrap gap-2.5">
          {colors.map((c) => {
            const selected = config.colorId === c.id
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={selected}
                onClick={() => onChange('colorId', c.id)}
                className={`min-h-[44px] pl-2.5 pr-4 rounded-full border inline-flex items-center gap-2 font-sans text-sm font-semibold transition-colors ${
                  selected
                    ? 'bg-navy-800 text-cream-100 border-navy-800'
                    : 'bg-white text-navy-900 border-cream-200 hover:border-navy-500'
                }`}
              >
                <span
                  className="w-5 h-5 rounded-full border border-navy-900/20 flex-shrink-0"
                  style={{ backgroundColor: c.hex }}
                  aria-hidden="true"
                />
                {c.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Jumlah & Target Waktu */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 border-t border-cream-200">
        <div>
          <label
            htmlFor="config-quantity"
            className="block font-sans text-sm font-semibold text-navy-900 mb-2"
          >
            Jumlah Pesanan (pcs)
          </label>
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => adjustQty(-10)}
              className="min-h-[44px] px-3 rounded-full border border-cream-200 bg-white font-sans text-xs font-semibold text-navy-900 hover:bg-navy-50"
            >
              −10
            </button>
            <button
              type="button"
              onClick={() => adjustQty(-1)}
              className="min-h-[44px] px-3.5 rounded-full border border-cream-200 bg-white font-sans text-sm font-semibold text-navy-900 hover:bg-navy-50"
            >
              −1
            </button>
            <input
              id="config-quantity"
              type="number"
              min={1}
              value={config.quantity}
              onChange={(e) =>
                onChange('quantity', Math.max(1, Number(e.target.value) || 1))
              }
              className="w-20 min-h-[44px] text-center border-[1.5px] border-navy-300 rounded-[10px] bg-white font-sans text-sm font-semibold text-navy-900"
            />
            <button
              type="button"
              onClick={() => adjustQty(1)}
              className="min-h-[44px] px-3.5 rounded-full border border-cream-200 bg-white font-sans text-sm font-semibold text-navy-900 hover:bg-navy-50"
            >
              +1
            </button>
            <button
              type="button"
              onClick={() => adjustQty(10)}
              className="min-h-[44px] px-3 rounded-full border border-cream-200 bg-white font-sans text-xs font-semibold text-navy-900 hover:bg-navy-50"
            >
              +10
            </button>
          </div>
        </div>

        <div>
          <p className="font-sans text-sm font-semibold text-navy-900 mb-2">Target Waktu</p>
          <div className="flex flex-wrap gap-2">
            {deadlines.map((d) => (
              <OptionButton
                key={d.id}
                selected={config.deadline === d.id}
                onClick={() => onChange('deadline', d.id)}
              >
                {d.label}
              </OptionButton>
            ))}
          </div>
        </div>
      </div>

      {/* Instansi / Perusahaan */}
      <div>
        <label
          htmlFor="config-organization"
          className="block font-sans text-sm font-semibold text-navy-900 mb-2"
        >
          Instansi / Perusahaan
        </label>
        <input
          id="config-organization"
          type="text"
          value={config.organization}
          onChange={(e) => onChange('organization', e.target.value)}
          placeholder="Contoh: PT Nusantara / Komunitas Alumni"
          className="input-field"
        />
      </div>
    </div>
  )
}
