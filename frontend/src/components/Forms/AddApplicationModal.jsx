import { useState, useEffect } from 'react'
import Modal from '../UI/Modal'
import { getCompanies, createCompany } from '../../api/companies'
import client from '../../api/client'

const STATUSES = [
  { value: 'wishlist',    label: 'Por aplicar'    },
  { value: 'applied',     label: 'Aplicado'       },
  { value: 'interview_1', label: 'Entrevista'     },
  { value: 'technical',   label: 'Prueba técnica' },
  { value: 'offer',       label: 'Oferta'         },
  { value: 'rejected',    label: 'Rechazado'      },
  { value: 'accepted',    label: 'Aceptado'       },
]

const SOURCES = ['LinkedIn','Indeed','Computrabajo','GetOnBoard','Torre','Referido','Otro']

const EMPTY = {
  title: '', url: '', salary_range: '', source: '',
  company_id: '', status: 'applied', applied_date: '', notes: '',
}

export default function AddApplicationModal({ isOpen, onClose, onCreated }) {
  const [form, setForm]           = useState(EMPTY)
  const [companies, setCompanies] = useState([])
  const [loading, setLoading]     = useState(false)
  const [error, setError]         = useState('')
  const [newCompany, setNewCompany] = useState('')
  const [addingCompany, setAddingCompany] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setForm(EMPTY)
      setError('')
      getCompanies().then(setCompanies).catch(() => {})
    }
  }, [isOpen])

  const set = (field) => (e) => setForm(prev => ({ ...prev, [field]: e.target.value }))

  const handleAddCompany = async () => {
    if (!newCompany.trim()) return
    try {
      setAddingCompany(true)
      const created = await createCompany({ name: newCompany.trim() })
      setCompanies(prev => [...prev, created])
      setForm(prev => ({ ...prev, company_id: String(created.id) }))
      setNewCompany('')
    } catch {
      setError('No se pudo crear la empresa.')
    } finally {
      setAddingCompany(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.title.trim()) { setError('El título es requerido.'); return }
    setLoading(true)
    setError('')
    try {
      // 1. Create job posting
      const jobPayload = {
        title:        form.title,
        url:          form.url,
        salary_range: form.salary_range,
        source:       form.source,
        company:      form.company_id || null,
      }
      const { data: job } = await client.post('/jobs/', jobPayload)

      // 2. Create application
      const appPayload = {
        job_posting:  job.id,
        status:       form.status,
        applied_date: form.applied_date || null,
        notes:        form.notes,
      }
      const { data: app } = await client.post('/applications/', appPayload)
      onCreated(app)
      onClose()
    } catch (err) {
      setError(err.response?.data?.detail || 'Error al guardar. Revisa los campos.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Nueva postulación">
      <form onSubmit={handleSubmit}>

        <div className="form-group">
          <label>Cargo / Título *</label>
          <input value={form.title} onChange={set('title')} placeholder="ej. Frontend Developer Jr." autoFocus />
        </div>

        <div className="form-group">
          <label>Empresa</label>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <select value={form.company_id} onChange={set('company_id')} style={{ flex: 1 }}>
              <option value="">Sin empresa</option>
              {companies.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.4rem' }}>
            <input
              value={newCompany}
              onChange={e => setNewCompany(e.target.value)}
              placeholder="O escribe el nombre y agrégala..."
              onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); handleAddCompany() } }}
            />
            <button
              type="button"
              className="btn btn-ghost"
              onClick={handleAddCompany}
              disabled={addingCompany || !newCompany.trim()}
              style={{ whiteSpace: 'nowrap' }}
            >
              + Agregar
            </button>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Estado</label>
            <select value={form.status} onChange={set('status')}>
              {STATUSES.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label>Fuente</label>
            <select value={form.source} onChange={set('source')}>
              <option value="">Selecciona...</option>
              {SOURCES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Salario estimado</label>
            <input value={form.salary_range} onChange={set('salary_range')} placeholder="ej. $3.000.000 – $4.000.000" />
          </div>
          <div className="form-group">
            <label>Fecha de aplicación</label>
            <input type="date" value={form.applied_date} onChange={set('applied_date')} />
          </div>
        </div>

        <div className="form-group">
          <label>URL de la oferta</label>
          <input type="url" value={form.url} onChange={set('url')} placeholder="https://..." />
        </div>

        <div className="form-group">
          <label>Notas</label>
          <textarea
            value={form.notes}
            onChange={set('notes')}
            rows={3}
            placeholder="Contacto, requisitos especiales, próximos pasos..."
            style={{ resize: 'vertical' }}
          />
        </div>

        {error && (
          <p style={{ color: '#f87171', fontSize: '0.8125rem', marginBottom: '1rem' }}>{error}</p>
        )}

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
          <button type="button" className="btn btn-ghost" onClick={onClose}>Cancelar</button>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Guardando…' : 'Guardar postulación'}
          </button>
        </div>
      </form>
    </Modal>
  )
}
