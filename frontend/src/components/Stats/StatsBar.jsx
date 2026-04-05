import { useState, useEffect } from 'react'
import { getStats } from '../../api/stats'

function StatCard({ label, value, sub, accent }) {
  return (
    <div style={{
      background: 'var(--bg2)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      padding: '1.1rem 1.25rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '0.25rem',
      flex: '1 1 150px',
      minWidth: 0,
    }}>
      <span style={{ fontSize: '0.75rem', color: 'var(--text-3)', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
        {label}
      </span>
      <span style={{
        fontFamily: 'var(--font-head)',
        fontSize: '1.875rem',
        fontWeight: 700,
        letterSpacing: '-0.03em',
        color: accent || 'var(--text)',
        lineHeight: 1.1,
      }}>
        {value ?? '—'}
      </span>
      {sub && (
        <span style={{ fontSize: '0.75rem', color: 'var(--text-3)' }}>{sub}</span>
      )}
    </div>
  )
}

export default function StatsBar() {
  const [stats, setStats]   = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getStats()
      .then(setStats)
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
        {[1,2,3,4].map(i => (
          <div key={i} style={{
            flex: '1 1 150px', height: 90,
            background: 'var(--bg2)', borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border)',
            animation: 'pulse 1.5s ease-in-out infinite',
          }} />
        ))}
        <style>{`@keyframes pulse { 0%,100%{opacity:.6} 50%{opacity:1} }`}</style>
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
      <StatCard
        label="Total aplicadas"
        value={stats?.total ?? 0}
        sub="postulaciones registradas"
      />
      <StatCard
        label="En proceso"
        value={stats?.active ?? 0}
        sub="activas ahora"
        accent="var(--accent)"
      />
      <StatCard
        label="Tasa de respuesta"
        value={stats?.response_rate != null ? `${stats.response_rate}%` : '—'}
        sub="de las aplicadas"
        accent={stats?.response_rate >= 30 ? '#4ade80' : '#fbbf24'}
      />
      <StatCard
        label="Tiempo promedio"
        value={stats?.avg_days != null ? `${stats.avg_days}d` : '—'}
        sub="hasta primera respuesta"
      />
    </div>
  )
}
