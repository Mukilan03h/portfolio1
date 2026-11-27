import { TECH } from '../../lib/tech'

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
        background: color ? t.hex : 'transparent',
        color: color ? '#fff' : 'currentColor',
        border: color ? 'none' : '1.5px solid currentColor',
      }}
    >
      {t.mono}
    </span>
  )
}
