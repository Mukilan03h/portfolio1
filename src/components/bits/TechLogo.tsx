import { TECH } from '../../lib/tech'

const lum = (r: number, g: number, b: number) => {
  const f = (c: number) => ((c /= 255) <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)
}
const light = (hex: string) => lum(...rgb(hex)) > 0.4
const rgb = (hex: string): [number, number, number] => {
  const n = parseInt(hex.slice(1), 16)
  return [n >> 16, (n >> 8) & 255, n & 255]
}
/* darken a brand colour until white letters on it reach 4.5:1 */
const tileBg = (hex: string) => {
  if (light(hex)) return hex
  let [r, g, b] = rgb(hex)
  while (1.05 / (lum(r, g, b) + 0.05) < 4.5) [r, g, b] = [r * 0.9, g * 0.9, b * 0.9].map(Math.round) as [number, number, number]
  return `rgb(${r},${g},${b})`
}

/* A tech logo: brand SVG when available, else a lettered tile. `color` paints it in brand colour. */
export function TechLogo({ id, size = 20, color = false, className = '' }: { id: string; size?: number; color?: boolean; className?: string }) {
  const t = TECH[id]
  if (!t) return null
  if (t.path)
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill={color ? t.hex : 'currentColor'} className={className} role="img" aria-label={t.name}>
        <path d={t.path} />
      </svg>
    )
  return (
    <span
      role="img"
      aria-label={t.name}
      className={`inline-grid place-items-center rounded-[5px] font-mono font-bold leading-none ${className}`}
      style={{
        width: size,
        height: size,
        fontSize: size * (t.mono!.length > 2 ? 0.3 : 0.42),
        background: color ? tileBg(t.hex) : 'transparent',
        color: color ? (light(t.hex) ? '#0d0d0d' : '#fff') : 'currentColor',
        border: color ? 'none' : '1.5px solid currentColor',
      }}
    >
      {t.mono}
    </span>
  )
}
