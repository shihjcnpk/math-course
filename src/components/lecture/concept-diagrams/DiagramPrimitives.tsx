import type { ReactNode } from 'react'

export interface ConceptScene {
  title: string
  caption: string
  content: ReactNode
}

export const C_BLUE = '#2563eb'
export const C_ROSE = '#e11d48'
export const C_PURPLE = '#7c3aed'
export const C_SLATE = '#334155'
export const C_MUTED = '#64748b'
export const C_GREEN = '#059669'
export const C_AMBER = '#d97706'

export function Box({
  x,
  y,
  w,
  h,
  title,
  sub,
  fill = '#eff6ff',
  stroke = C_BLUE,
  textColor = C_SLATE,
  rx = 10,
}: {
  x: number
  y: number
  w: number
  h: number
  title: string
  sub?: string
  fill?: string
  stroke?: string
  textColor?: string
  rx?: number
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={rx} fill={fill} stroke={stroke} strokeWidth="2.5" />
      <text
        x={x + w / 2}
        y={sub ? y + h / 2 - 7 : y + h / 2 + 1}
        textAnchor="middle"
        dominantBaseline="middle"
        fill={textColor}
        fontSize="14"
        fontWeight="700"
      >
        {title}
      </text>
      {sub && (
        <text
          x={x + w / 2}
          y={y + h / 2 + 12}
          textAnchor="middle"
          dominantBaseline="middle"
          fill={C_MUTED}
          fontSize="11.5"
          fontWeight="600"
        >
          {sub}
        </text>
      )}
    </g>
  )
}

export function Arrow({
  x1,
  y1,
  x2,
  y2,
  color = C_SLATE,
  dashed = false,
  label,
  lx,
  ly,
}: {
  x1: number
  y1: number
  x2: number
  y2: number
  color?: string
  dashed?: boolean
  label?: string
  lx?: number
  ly?: number
}) {
  const dx = x2 - x1
  const dy = y2 - y1
  const len = Math.hypot(dx, dy) || 1
  const ux = dx / len
  const uy = dy / len
  const ax = x2 - ux * 9 + uy * 5
  const ay = y2 - uy * 9 - ux * 5
  const bx = x2 - ux * 9 - uy * 5
  const by = y2 - uy * 9 + ux * 5
  return (
    <g>
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={color}
        strokeWidth="2.5"
        strokeDasharray={dashed ? '6 4' : undefined}
        strokeLinecap="round"
      />
      <polygon points={`${x2},${y2} ${ax},${ay} ${bx},${by}`} fill={color} />
      {label && (
        <text
          x={lx ?? (x1 + x2) / 2}
          y={ly ?? (y1 + y2) / 2 - 9}
          textAnchor="middle"
          dominantBaseline="middle"
          fill={color}
          fontSize="12"
          fontWeight="700"
          paintOrder="stroke"
          stroke="#fff"
          strokeWidth="3"
        >
          {label}
        </text>
      )}
    </g>
  )
}

export function Txt({
  x,
  y,
  text,
  fill = C_SLATE,
  size = 13.5,
  weight = 700,
  anchor = 'middle',
}: {
  x: number
  y: number
  text: string
  fill?: string
  size?: number
  weight?: number
  anchor?: 'start' | 'middle' | 'end'
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      dominantBaseline="middle"
      fill={fill}
      fontSize={size}
      fontWeight={weight}
      paintOrder="stroke"
      stroke="#fff"
      strokeWidth="3"
    >
      {text}
    </text>
  )
}

export function Pt({
  x,
  y,
  label,
  dx = 0,
  dy = -14,
  color = C_SLATE,
}: {
  x: number
  y: number
  label: string
  dx?: number
  dy?: number
  color?: string
}) {
  return (
    <g>
      <circle cx={x} cy={y} r="4.5" fill="#fff" stroke={color} strokeWidth="2.5" />
      <Txt x={x + dx} y={y + dy} text={label} fill={color} size={13} />
    </g>
  )
}

export function RightAngleMark({
  x,
  y,
  dx = 1,
  dy = -1,
  size = 12,
  color = C_ROSE,
}: {
  x: number
  y: number
  dx?: number
  dy?: number
  size?: number
  color?: string
}) {
  return (
    <path
      d={`M ${x + dx * size} ${y} L ${x + dx * size} ${y + dy * size} L ${x} ${y + dy * size}`}
      fill="none"
      stroke={color}
      strokeWidth="2.2"
    />
  )
}

export function NumberLine({
  y,
  min,
  max,
  x0 = 40,
  x1 = 560,
  labels = true,
}: {
  y: number
  min: number
  max: number
  x0?: number
  x1?: number
  labels?: boolean
}) {
  const span = max - min
  const xs = Array.from({ length: span + 1 }, (_, i) => min + i)
  const xf = (v: number) => x0 + ((v - min) / span) * (x1 - x0)
  return (
    <g>
      <line x1={x0 - 10} y1={y} x2={x1 + 14} y2={y} stroke={C_SLATE} strokeWidth="2.5" />
      <polygon points={`${x1 + 20},${y} ${x1 + 10},${y - 5} ${x1 + 10},${y + 5}`} fill={C_SLATE} />
      {xs.map((v) => (
        <g key={v}>
          <line x1={xf(v)} y1={y - 6} x2={xf(v)} y2={y + 6} stroke={C_SLATE} strokeWidth="2" />
          {labels && <Txt x={xf(v)} y={y + 18} text={String(v)} size={11.5} fill={v === 0 ? C_ROSE : C_SLATE} />}
        </g>
      ))}
    </g>
  )
}
