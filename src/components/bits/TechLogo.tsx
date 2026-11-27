import { TECH } from '../../lib/tech'

/* Official full-colour logo (or a line icon for concepts), sitting on a white tile so
 * dark logos stay visible on dark sections. `bare` drops the tile. */
export function TechLogo({ id, size = 20, tile = true, className = '' }: { id: string; size?: number; tile?: boolean; className?: string }) {
  const t = TECH[id]
  if (!t) return null
  const inner = t.logo ? (
    <img src={t.logo} alt={t.name} width={size} height={size} loading="lazy" decoding="async" draggable={false} style={{ width: size, height: size, objectFit: 'contain' }} />
  ) : t.icon ? (
    <t.icon size={size} strokeWidth={1.7} className="text-ink/75" aria-label={t.name} />
  ) : null
  if (!tile) return <span className={`inline-grid place-items-center ${className}`}>{inner}</span>
  const pad = Math.round(size * 0.45)
  return (
    <span className={`inline-grid shrink-0 place-items-center rounded-[28%] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.06),0_0_0_1px_rgba(0,0,0,0.05)] ${className}`} style={{ width: size + pad * 2, height: size + pad * 2 }}>
      {inner}
    </span>
  )
}
