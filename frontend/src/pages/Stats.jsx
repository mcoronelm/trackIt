import { useState, useEffect } from 'react'
import { getStats } from '../api/stats'
import { getApplications } from '../api/applications'
import StatsBar from '../components/Stats/StatsBar'
import StatusChart from '../components/Stats/StatusChart'
import Badge from '../components/UI/Badge'
import dayjs from 'dayjs'

export default function Stats() {
  const [apps, setApps]       = useState([])
  const [stats, setStats]     = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([getApplications(), getStats()])
      .then(([a, s]) => { setApps(a); setStats(s) })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  // Recent activity: last 10 updated
  const recent = [...apps]
    .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))
    .slice(0, 10)

  // Source breakdown
  const bySource = apps.reduce((acc, a) => {
    const src = a.job_posting?.source || 'Sin fuente'
    acc[src] = (acc[src] || 0) + 1
    return acc
  }, {})
  const sourceEntries = Object.entries(bySource).sort((a, b) => b[1] - a[1])
  const maxSource = Math.max(...sourceEntries.map(([,v]) => v), 1)

  return (
    <>
      <div className="page-header">
        <h1 className="page-title">Métricas</h1>
      </div>

      {/* Top stats */}
      <StatsBar />

      {/* Two column grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
        {/* Status distribution */}
        <StatusChart />

        {/* Source breakdown */}
        <div style={{
          background: 'var(--bg2)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-lg)',
          padding: '1.5rem',
        }}>
          <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '0.9375rem', fontWeight: 600, marginBottom: '1.5rem', color: 'var(--text-2)' }}>
            Por fuente
          </h3>
          {sourceEntries.length === 0 ? (
            <p style={{ color: 'var(--text-3)', fontSize: '0.875rem' }}>Sin datos aún</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
              {sourceEntries.map(([source, count]) => (
                <div key={source} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <span style={{ width: 110, fontSize: '0.8125rem', color: 'var(--text-2)', flexShrink: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {source}
                  </span>
                  <div style={{ flex: 1, background: 'var(--bg3)', borderRadius: 99, height: 8, overflow: 'hidden' }}>
                    <div style={{
                      width: `${(count / maxSource) * 100}%`,
                      background: 'var(--accent)',
                      height: '100%',
                      borderRadius: 99,
                      transition: 'width 0.6s ease',
                      minWidth: count > 0 ? 8 : 0,
                    }} />
                  </div>
                  <span style={{ width: 24, textAlign: 'right', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text)', fontFamily: 'var(--font-head)', flexShrink: 0 }}>
                    {count}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recent activity */}
      <div style={{
        background: 'var(--bg2)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
      }}>
        <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border)' }}>
          <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '0.9375rem', fontWeight: 600, color: 'var(--text-2)' }}>
            Actividad reciente
          </h3>
        </div>

        {loading ? (
          <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-3)' }}>Cargando…</div>
        ) : recent.length === 0 ? (
          <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-3)', fontSize: '0.875rem' }}>
            Agrega tu primera postulación en el Tablero
          </div>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                {['Cargo','Empresa','Estado','Actualizado'].map(h => (
                  <th key={h} style={{ padding: '0.75rem 1.5rem', textAlign: 'left', fontSize: '0.75rem', color: 'var(--text-3)', fontWeight: 500, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recent.map((app, i) => (
                <tr
                  key={app.id}
                  style={{
                    borderBottom: i < recent.length - 1 ? '1px solid var(--border)' : 'none',
                    transition: 'background 0.1s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--bg3)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding: '0.875rem 1.5rem', fontSize: '0.875rem', fontWeight: 500 }}>
                    {app.job_posting?.title || '—'}
                  </td>
                  <td style={{ padding: '0.875rem 1.5rem', fontSize: '0.875rem', color: 'var(--text-2)' }}>
                    {app.job_posting?.company?.name || '—'}
                  </td>
                  <td style={{ padding: '0.875rem 1.5rem' }}>
                    <Badge status={app.status} size="sm" />
                  </td>
                  <td style={{ padding: '0.875rem 1.5rem', fontSize: '0.8125rem', color: 'var(--text-3)' }}>
                    {dayjs(app.updated_at).format('DD MMM YYYY')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  )
}
