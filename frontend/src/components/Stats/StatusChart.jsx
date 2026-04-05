import { useState, useEffect } from 'react'
import { getStats } from '../../api/stats'

const STATUS_META = {
  wishlist:    { label: 'Por aplicar',    color: '#555' },
  applied:     { label: 'Aplicado',       color: '#3b82f6' },
  interview_1: { label: 'Entrevista',     color: '#22c55e' },
  technical:   { label: 'Prueba técnica', color: '#f59e0b' },
  offer:       { label: 'Oferta',         color: '#86efac' },
  rejected:    { label: 'Rechazado',      color: '#ef4444' },
  accepted:    { label: 'Aceptado',       color: '#2dd4bf' },
}

export default function StatusChart() {
  const [stats, setStats]     = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getStats().then(setStats).catch(() => {}).finally(() => setLoading(false))
  }, [])

  if (loading) return (
    <div style={{ height: 220, background: 'var(--bg2)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)' }} />
  )

  const byStatus = stats?.by_status || {}
  const entries  = Object.entries(STATUS_META).map(([key, meta]) => ({
    key, ...meta, count: byStatus[key] || 0,
  }))
  const max = Math.max(...entries.map(e => e.count), 1)

  return (
    <div style={{
      background: 'var(--bg2)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      padding: '1.5rem',
    }}>
      <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '0.9375rem', fontWeight: 600, marginBottom: '1.5rem', color: 'var(--text-2)' }}>
        Distribución por estado
      </h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
        {entries.map(({ key, label, color, count }) => (
          <div key={key} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            {/* Label */}
            <span style={{ width: 120, fontSize: '0.8125rem', color: 'var(--text-2)', flexShrink: 0 }}>
              {label}
            </span>

            {/* Bar */}
            <div style={{ flex: 1, background: 'var(--bg3)', borderRadius: 99, height: 8, overflow: 'hidden' }}>
              <div style={{
                width: `${(count / max) * 100}%`,
                background: color,
                height: '100%',
                borderRadius: 99,
                transition: 'width 0.6s cubic-bezier(.4,0,.2,1)',
                minWidth: count > 0 ? 8 : 0,
              }} />
            </div>

            {/* Count */}
            <span style={{
              width: 28,
              textAlign: 'right',
              fontSize: '0.8125rem',
              fontWeight: 600,
              color: count > 0 ? 'var(--text)' : 'var(--text-3)',
              flexShrink: 0,
              fontFamily: 'var(--font-head)',
            }}>
              {count}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
