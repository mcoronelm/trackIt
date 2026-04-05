import { useState } from 'react'
import { createCompany } from '../../api/companies'

const SECTORS = [
  'Tecnología','Fintech','E-commerce','Salud','Educación',
  'Logística','Entretenimiento','Consultoría','Gobierno','Otro',
]

const EMPTY = { name: '', sector: '', url: '', notes: '' }

export default function AddCompanyForm({ onCreated, onCancel }) {
  const [form, setForm]     = useState(EMPTY)
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')

  const set = (field) => (e) => setForm(prev => ({ ...prev, [field]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name.trim()) { setError('El nombre es requerido.'); return }
    setLoading(true)
    setError('')
    try {
      const created = await createCompany(form)
      onCreated(created)
      setForm(EMPTY)
    } catch (err) {
      setError(err.response?.data?.detail || 'Error al crear la empresa.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ padding: '1.25rem', background: 'var(--bg3)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)' }}>
      <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '1rem', fontWeight: 600, marginBottom: '1.25rem' }}>
        Nueva empresa
      </h3>

      <div className="form-group">
        <label>Nombre *</label>
        <input value={form.name} onChange={set('name')} placeholder="ej. Mercado Libre" autoFocus />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Sector</label>
          <select value={form.sector} onChange={set('sector')}>
            <option value="">Selecciona...</option>
            {SECTORS.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label>Sitio web</label>
          <input type="url" value={form.url} onChange={set('url')} placeholder="https://..." />
        </div>
      </div>

      <div className="form-group">
        <label>Notas</label>
        <textarea
          value={form.notes}
          onChange={set('notes')}
          rows={2}
          placeholder="Cultura, tamaño, contactos..."
          style={{ resize: 'vertical' }}
        />
      </div>

      {error && (
        <p style={{ color: '#f87171', fontSize: '0.8125rem', marginBottom: '0.75rem' }}>{error}</p>
      )}

      <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
        {onCancel && (
          <button type="button" className="btn btn-ghost" onClick={onCancel}>Cancelar</button>
        )}
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Guardando…' : 'Agregar empresa'}
        </button>
      </div>
    </form>
  )
}
