export type UniformGender = 'pria' | 'wanita'
export type UniformSleeve = 'pendek' | 'tiga-perempat' | 'panjang'
export type UniformCollar = 'kemeja' | 'shanghai' | 'bulat'
export type UniformPocket = 0 | 1 | 2
export type UniformFit = 'regular' | 'slim'
export type UniformDeadline = string

export interface UniformConfig {
  gender: UniformGender
  sleeve: UniformSleeve
  collar: UniformCollar
  pocket: UniformPocket
  fit: UniformFit
  motifId: string
  colorId: string
  logo: boolean
  quantity: number
  deadline: UniformDeadline
  organization: string
}

export interface UniformMotifOption {
  id: string
  label: string
  description: string
}

export interface UniformColorOption {
  id: string
  label: string
  hex: string
  /** Automatic contrast stroke for motif lines */
  motifStroke: string
  /** Automatic contrast accent for buttons/logo */
  accentColor: string
}

export const uniformGenders: { id: UniformGender; label: string }[] = [
  { id: 'pria', label: 'Pria' },
  { id: 'wanita', label: 'Wanita' },
]

export const uniformSleeves: { id: UniformSleeve; label: string }[] = [
  { id: 'pendek', label: 'Pendek' },
  { id: 'tiga-perempat', label: '¾' },
  { id: 'panjang', label: 'Panjang' },
]

export const uniformCollars: { id: UniformCollar; label: string }[] = [
  { id: 'kemeja', label: 'Kemeja' },
  { id: 'shanghai', label: 'Shanghai' },
  { id: 'bulat', label: 'Bulat' },
]

export const uniformPockets: { id: UniformPocket; label: string }[] = [
  { id: 0, label: 'Tanpa' },
  { id: 1, label: '1' },
  { id: 2, label: '2' },
]

export const uniformFits: { id: UniformFit; label: string }[] = [
  { id: 'regular', label: 'Regular' },
  { id: 'slim', label: 'Slim' },
]

export const uniformMotifs: UniformMotifOption[] = [
  { id: 'kawung', label: 'Kawung', description: 'Geometris klasik simetris' },
  { id: 'parang', label: 'Parang', description: 'Garis diagonal berkarakter' },
  { id: 'truntum', label: 'Truntum', description: 'Taburan bunga harmonis' },
  { id: 'polos', label: 'Polos', description: 'Tampilan bersih tanpa motif' },
]

export const uniformColors: UniformColorOption[] = [
  {
    id: 'navy',
    label: 'Navy',
    hex: '#1E3F7A',
    motifStroke: '#E3C079',
    accentColor: '#C8993E',
  },
  {
    id: 'soga',
    label: 'Soga',
    hex: '#8A5A2B',
    motifStroke: '#F6E9C9',
    accentColor: '#F6E9C9',
  },
  {
    id: 'zaitun',
    label: 'Zaitun',
    hex: '#4A5D3F',
    motifStroke: '#EADFC6',
    accentColor: '#E3C079',
  },
  {
    id: 'marun',
    label: 'Marun',
    hex: '#6B1D2F',
    motifStroke: '#F6E9C9',
    accentColor: '#E3C079',
  },
  {
    id: 'arang',
    label: 'Arang',
    hex: '#283142',
    motifStroke: '#DDE5F5',
    accentColor: '#C8993E',
  },
  {
    id: 'krem',
    label: 'Krem',
    hex: '#EADFC6',
    motifStroke: '#1E3F7A',
    accentColor: '#1E3F7A',
  },
]

export const uniformDeadlines: { id: UniformDeadline; label: string }[] = [
  { id: 'secepatnya', label: 'Secepatnya' },
  { id: '1 bulan', label: '1 bulan' },
  { id: '2 bulan', label: '2 bulan' },
  { id: 'fleksibel', label: 'Fleksibel' },
]

export const defaultUniformConfig: UniformConfig = {
  gender: 'pria',
  sleeve: 'pendek',
  collar: 'kemeja',
  pocket: 1,
  fit: 'regular',
  motifId: 'kawung',
  colorId: 'navy',
  logo: true,
  quantity: 30,
  deadline: '1 bulan',
  organization: '',
}

export function formatUniformWhatsAppMessage(
  config: UniformConfig,
  colorsList: UniformColorOption[] = uniformColors
): string {
  const genderLabel = uniformGenders.find((g) => g.id === config.gender)?.label ?? config.gender
  const sleeveLabel = uniformSleeves.find((s) => s.id === config.sleeve)?.label ?? config.sleeve
  const collarLabel = uniformCollars.find((c) => c.id === config.collar)?.label ?? config.collar
  const pocketLabel = uniformPockets.find((p) => p.id === config.pocket)?.label ?? String(config.pocket)
  const fitLabel = uniformFits.find((f) => f.id === config.fit)?.label ?? config.fit
  const motifLabel = uniformMotifs.find((m) => m.id === config.motifId)?.label ?? config.motifId
  const colorLabel = colorsList.find((c) => c.id === config.colorId)?.label ?? config.colorId

  return [
    'Halo Batik Benhur, saya ingin berkonsultasi mengenai pembuatan seragam batik custom.',
    '',
    'Spesifikasi dari konfigurator:',
    `- Model: ${genderLabel}`,
    `- Lengan: ${sleeveLabel}`,
    `- Kerah: ${collarLabel}`,
    `- Saku dada: ${pocketLabel}`,
    `- Potongan: ${fitLabel}`,
    `- Motif: ${motifLabel}`,
    `- Warna dasar: ${colorLabel}`,
    `- Logo dada kiri: ${config.logo ? 'Ya' : 'Tidak'}`,
    '',
    'Nama:',
    `Instansi/Perusahaan: ${config.organization.trim() || '-'}`,
    `Jumlah pesanan: ${config.quantity} pcs`,
    `Target waktu: ${config.deadline}`,
    '',
    'Mohon informasi lebih lanjut mengenai proses dan penawaran harga.',
  ].join('\n')
}
