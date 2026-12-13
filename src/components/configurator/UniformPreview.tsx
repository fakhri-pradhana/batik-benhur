import { useId } from 'react'
import { uniformColors, type UniformConfig, type UniformColorOption } from '@/data/uniformOptions'

interface UniformPreviewProps {
  config: UniformConfig
  colors?: UniformColorOption[]
  disclaimer?: string
  compactOnMobile?: boolean
}

export default function UniformPreview({
  config,
  colors = uniformColors,
  disclaimer,
  compactOnMobile = false,
}: UniformPreviewProps) {
  const uid = useId().replace(/:/g, '')
  const color = colors.find((c) => c.id === config.colorId) ?? colors[0] ?? uniformColors[0]
  const isWomen = config.gender === 'wanita'
  const isSlim = config.fit === 'slim'

  // Silhouette coordinates
  const shoulderX = isWomen ? 50 : 58
  const waistInset = (isWomen ? 10 : 4) + (isSlim ? 7 : 0)
  const hemY = isWomen ? 298 : 284
  const hipOut = isWomen ? 6 : 0

  const leftShoulderX = 160 - shoulderX
  const rightShoulderX = 160 + shoulderX
  const leftWaistX = 160 - (shoulderX - waistInset)
  const rightWaistX = 160 + (shoulderX - waistInset)
  const leftHemX = 160 - (shoulderX - waistInset + hipOut + 4)
  const rightHemX = 160 + (shoulderX - waistInset + hipOut + 4)

  const bodyPath = [
    `M ${leftShoulderX} 74`,
    `Q 160 62 ${rightShoulderX} 74`,
    `L ${rightShoulderX + 6} 138`,
    `Q ${rightWaistX} 195 ${rightHemX} ${hemY}`,
    `Q 160 ${hemY + 8} ${leftHemX} ${hemY}`,
    `Q ${leftWaistX} 195 ${leftShoulderX - 6} 138`,
    'Z',
  ].join(' ')

  // Sleeve paths based on config.sleeve
  let leftSleevePath = ''
  let rightSleevePath = ''
  if (config.sleeve === 'pendek') {
    leftSleevePath = `M ${leftShoulderX} 74 L ${leftShoulderX - 38} 122 L ${leftShoulderX - 20} 140 L ${leftShoulderX - 4} 122 Z`
    rightSleevePath = `M ${rightShoulderX} 74 L ${rightShoulderX + 38} 122 L ${rightShoulderX + 20} 140 L ${rightShoulderX + 4} 122 Z`
  } else if (config.sleeve === 'tiga-perempat') {
    leftSleevePath = `M ${leftShoulderX} 74 L ${leftShoulderX - 54} 174 L ${leftShoulderX - 34} 186 L ${leftShoulderX - 5} 124 Z`
    rightSleevePath = `M ${rightShoulderX} 74 L ${rightShoulderX + 54} 174 L ${rightShoulderX + 34} 186 L ${rightShoulderX + 5} 124 Z`
  } else {
    leftSleevePath = `M ${leftShoulderX} 74 L ${leftShoulderX - 66} 230 L ${leftShoulderX - 46} 238 L ${leftShoulderX - 5} 124 Z`
    rightSleevePath = `M ${rightShoulderX} 74 L ${rightShoulderX + 66} 230 L ${rightShoulderX + 46} 238 L ${rightShoulderX + 5} 124 Z`
  }

  const patternId = `motif-${config.motifId}-${uid}`
  const clipId = `garment-clip-${uid}`

  const showPlacket = config.collar !== 'bulat'
  const buttonYs = [108, 144, 180, 216, 252]

  return (
    <div
      className={`bg-cream-100 border border-cream-200 rounded-2xl ${
        compactOnMobile ? 'p-3 sm:p-4 lg:p-6' : 'p-4 sm:p-6'
      }`}
    >
      <div
        className={`mx-auto flex items-center justify-center ${
          compactOnMobile
            ? 'h-[170px] sm:h-[220px] lg:h-auto lg:aspect-[4/4.3] lg:max-h-[360px]'
            : 'aspect-[4/4.3] max-h-[360px]'
        }`}
      >
        <svg
          viewBox="0 0 320 340"
          className="w-full h-full max-w-[300px]"
          role="img"
          aria-label={`Ilustrasi seragam ${config.gender} motif ${config.motifId} warna ${color.label}`}
        >
          <defs>
            {/* Motif Pattern */}
            {config.motifId === 'kawung' && (
              <pattern id={patternId} width="28" height="28" patternUnits="userSpaceOnUse">
                <ellipse cx="14" cy="7" rx="4" ry="6.5" fill="none" stroke={color.motifStroke} strokeWidth="1.2" strokeOpacity="0.48" />
                <ellipse cx="14" cy="21" rx="4" ry="6.5" fill="none" stroke={color.motifStroke} strokeWidth="1.2" strokeOpacity="0.48" />
                <ellipse cx="7" cy="14" rx="6.5" ry="4" fill="none" stroke={color.motifStroke} strokeWidth="1.2" strokeOpacity="0.48" />
                <ellipse cx="21" cy="14" rx="6.5" ry="4" fill="none" stroke={color.motifStroke} strokeWidth="1.2" strokeOpacity="0.48" />
                <circle cx="14" cy="14" r="1.6" fill={color.motifStroke} fillOpacity="0.48" />
              </pattern>
            )}
            {config.motifId === 'parang' && (
              <pattern id={patternId} width="32" height="32" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
                <path d="M0 10 Q8 4 16 10 T32 10" fill="none" stroke={color.motifStroke} strokeWidth="1.6" strokeOpacity="0.48" />
                <path d="M0 24 Q8 18 16 24 T32 24" fill="none" stroke={color.motifStroke} strokeWidth="1.2" strokeOpacity="0.34" />
                <circle cx="16" cy="17" r="1.8" fill={color.motifStroke} fillOpacity="0.4" />
              </pattern>
            )}
            {config.motifId === 'truntum' && (
              <pattern id={patternId} width="26" height="26" patternUnits="userSpaceOnUse">
                <path d="M13 7 L14.5 11.5 L19 13 L14.5 14.5 L13 19 L11.5 14.5 L7 13 L11.5 11.5 Z" fill="none" stroke={color.motifStroke} strokeWidth="1.1" strokeOpacity="0.48" />
                <circle cx="4" cy="4" r="1.2" fill={color.motifStroke} fillOpacity="0.35" />
                <circle cx="22" cy="22" r="1.2" fill={color.motifStroke} fillOpacity="0.35" />
              </pattern>
            )}

            <clipPath id={clipId}>
              <path d={bodyPath} />
              <path d={leftSleevePath} />
              <path d={rightSleevePath} />
            </clipPath>
          </defs>

          {/* Soft ground shadow */}
          <ellipse cx="160" cy={hemY + 22} rx="78" ry="10" fill="#0A1736" fillOpacity="0.12" />

          {/* Base garment: sleeves + body */}
          <path d={leftSleevePath} fill={color.hex} stroke="#0A1736" strokeOpacity="0.18" strokeWidth="1.2" />
          <path d={rightSleevePath} fill={color.hex} stroke="#0A1736" strokeOpacity="0.18" strokeWidth="1.2" />
          <path d={bodyPath} fill={color.hex} stroke="#0A1736" strokeOpacity="0.18" strokeWidth="1.2" />

          {/* Motif overlay clipped to garment */}
          {config.motifId !== 'polos' && (
            <rect
              x="0"
              y="0"
              width="320"
              height="340"
              fill={`url(#${patternId})`}
              clipPath={`url(#${clipId})`}
            />
          )}

          {/* Placket & Buttons */}
          {showPlacket && (
            <g>
              <rect
                x="155"
                y="74"
                width="10"
                height={hemY - 74}
                fill={color.hex}
                fillOpacity="0.88"
                stroke={color.motifStroke}
                strokeOpacity="0.35"
                strokeWidth="0.9"
              />
              {buttonYs.map((by) => (
                <circle
                  key={by}
                  cx="160"
                  cy={by}
                  r="2.4"
                  fill={color.accentColor}
                />
              ))}
            </g>
          )}

          {/* Collar layers */}
          {config.collar === 'kemeja' && (
            <g>
              <path
                d="M132 66 L160 92 L144 98 L124 74 Z"
                fill={color.hex}
                stroke={color.motifStroke}
                strokeWidth="1.3"
                strokeOpacity="0.85"
              />
              <path
                d="M188 66 L160 92 L176 98 L196 74 Z"
                fill={color.hex}
                stroke={color.motifStroke}
                strokeWidth="1.3"
                strokeOpacity="0.85"
              />
              <path
                d="M134 65 Q160 76 186 65"
                fill="none"
                stroke={color.motifStroke}
                strokeWidth="1.2"
                strokeOpacity="0.7"
              />
            </g>
          )}

          {config.collar === 'shanghai' && (
            <g>
              <path
                d="M134 62 Q160 72 186 62 L184 78 Q160 88 136 78 Z"
                fill={color.hex}
                stroke={color.motifStroke}
                strokeWidth="1.4"
                strokeOpacity="0.9"
              />
            </g>
          )}

          {config.collar === 'bulat' && (
            <path
              d="M132 68 Q160 96 188 68"
              fill="#FDFBF5"
              stroke={color.motifStroke}
              strokeWidth="1.8"
              strokeOpacity="0.8"
            />
          )}

          {/* Chest Pockets (0, 1, or 2) */}
          {config.pocket >= 1 && (
            <g>
              {/* Left chest pocket (viewer right) */}
              <path
                d="M178 118 H206 V142 Q192 148 178 142 Z"
                fill={color.hex}
                fillOpacity="0.92"
                stroke={color.motifStroke}
                strokeWidth="1.2"
                strokeOpacity="0.8"
              />
            </g>
          )}
          {config.pocket === 2 && (
            <g>
              {/* Right chest pocket (viewer left) */}
              <path
                d="M114 118 H142 V142 Q128 148 114 142 Z"
                fill={color.hex}
                fillOpacity="0.92"
                stroke={color.motifStroke}
                strokeWidth="1.2"
                strokeOpacity="0.8"
              />
            </g>
          )}

          {/* Logo on left chest (viewer right) */}
          {config.logo && (
            <g>
              <circle
                cx="192"
                cy={config.pocket >= 1 ? 105 : 122}
                r="8"
                fill={color.accentColor}
                stroke="#FDFBF5"
                strokeWidth="1"
                strokeOpacity="0.6"
              />
              <text
                x="192"
                y={config.pocket >= 1 ? 108 : 125}
                textAnchor="middle"
                fontSize="8"
                fontWeight="700"
                fill={color.id === 'krem' ? '#FDFBF5' : '#0A1736'}
                fontFamily="Playfair Display, serif"
              >
                B
              </text>
            </g>
          )}
        </svg>
      </div>

      {disclaimer && (
        <p
          className={`font-sans text-xs text-ink-muted text-center mt-2.5 leading-relaxed ${
            compactOnMobile ? 'hidden lg:block' : ''
          }`}
        >
          {disclaimer}
        </p>
      )}
    </div>
  )
}
