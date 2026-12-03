// As quatro hastes do símbolo da Click, a partir de ref/icon-logotipo.svg.
// Cada haste é um path próprio para poder ser animada ou acesa em separado.
export const hastePaths = [
  'M0 2.25l28.08 44.86c5.57,9.19 12.94,10.23 21.42,6.31l-28.6 -46.44c-5.97,-8.66 -12.9,-8.01 -20.9,-4.73z',
  'M29.48 6.07l15.92 26.11c5.81,9.48 13.6,10.56 22.45,7.2l-17.5 -27.39c-5.42,-8.73 -12.19,-11.51 -20.87,-5.92z',
  'M54.75 6.07l11.45 18c4.17,6.53 9.62,7.18 15.75,4.72l-12.57 -18.86c-3.89,-6.02 -8.65,-7.87 -14.63,-3.86z',
  'M73.33 6.28l7.53 11.84c2.75,4.3 6.34,4.73 10.37,3.11l-8.27 -12.41c-2.56,-3.96 -5.69,-5.18 -9.63,-2.54z',
] as const

type Props = {
  className?: string
  /** Índice da haste acesa (cena do sistema). Sem ele, todas ficam com a mesma cor. */
  active?: number
  title?: string
  /** Preenche as hastes com um degradê menta (bloco de cor da abertura). */
  gradientId?: string
}

export function Hastes({ className, active, title, gradientId }: Props) {
  return <svg className={className} viewBox="-1 -1 93.23 57.58" role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
    {gradientId && <defs>
      <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#9eeed6" />
        <stop offset=".55" stopColor="#47d7ac" />
        <stop offset="1" stopColor="#47d7ac" stopOpacity=".7" />
      </linearGradient>
    </defs>}
    {hastePaths.map((d, index) => <path
      key={d}
      d={d}
      className="haste"
      data-on={active === undefined ? undefined : index <= active}
      data-current={active === index || undefined}
      style={{ '--i': index, ...(gradientId ? { fill: 'url(#' + gradientId + ')' } : {}) } as React.CSSProperties}
    />)}
  </svg>
}
