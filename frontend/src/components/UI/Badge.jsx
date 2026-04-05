import React from 'react'

const STATUS_META = {
  wishlist:    { label: 'Por aplicar',    bg: '#2a2a2a', color: '#aaa' },
  applied:     { label: 'Aplicado',       bg: '#112240', color: '#60a5fa' },
  interview_1: { label: 'Entrevista',     bg: '#0d2e1f', color: '#4ade80' },
  technical:   { label: 'Prueba técnica', bg: '#2d1e00', color: '#fbbf24' },
  offer:       { label: 'Oferta',         bg: '#132613', color: '#86efac' },
  rejected:    { label: 'Rechazado',      bg: '#2a0f0f', color: '#f87171' },
  accepted:    { label: 'Aceptado',       bg: '#0d2626', color: '#2dd4bf' },
}

export default function Badge({ status, size = 'md' }) {
  const meta = STATUS_META[status] || { label: status, bg: '#2a2a2a', color: '#aaa' }
  const fontSize = size === 'sm' ? '0.6875rem' : '0.75rem'
  const padding  = size === 'sm' ? '0.15rem 0.5rem' : '0.2rem 0.6rem'

  return (
    <span style={{
      display: 'inline-block',
      background: meta.bg,
      color: meta.color,
      fontSize,
      fontWeight: 500,
      padding,
      borderRadius: '99px',
      letterSpacing: '0.02em',
      whiteSpace: 'nowrap',
    }}>
      {meta.label}
    </span>
  )
}

export { STATUS_META }
