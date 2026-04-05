import { useState, useEffect } from 'react'
import Modal from '../UI/Modal'
import Badge from '../UI/Badge'
import { getCompanies } from '../../api/companies'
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

export default function EditApplicationModal({ isOpen, onClose, application, onUpdated, onDeleted }) {
  const [form, setForm]           = useState({})
  const [companies, setCompanies] = useState([])
  const [loading, setLoading]     = useState(false)
  const [deleting, setDeleting]   = useState(false)
  const [error, setError]         = useState('')
  const [confirmDelete, setConfirmDelete] = useState(false)

  useEffect(() => {
    if (!isOpen || !application) return
    setError('')
    setConfirmDelete(false)
    setForm({
      title:        application.job_posting?.title        || '',
      url:          application.job_posting?.url          || '',
      salary_range: application.job_posting?.salary_range || '',
      source:       application.job_posting?.source       || '',
      company_id:   application.job_posting?.company?.id  ? String(application.job_posting.company.id) : '',
      status:       application.status,
      applied_date: application.applied_date || '',
      notes:        application.notes        || '',
    })
    getCompanies().then(setCompanies).catch(() => {})
  }, [isOpen, application])

  const set = (field) => (e) => setForm(prev => ({ ...prev, [field]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      // Update job posting
      await client.patch(`/jobs/${application.job_posting.id}/`, {
        title:        form.title,
        url:          form.url,
        salary_range: form.salary_range,
        source:       form.source,
        company:      form.company_id || null,
      })
      // Update application
      const { data: updated } = await client.patch(`/applications/${application.id}/`, {
        status:       form.status,
        applied_date: form.applied_date || null,
        notes:        form.notes,
      })
      onUpdated({ ...updated, job_posting: { ...application.job_posting, title: form.title, source: form.source, url: form.url } })
      onClose()
    } catch (err) {
      setError(err.response?.data?.detail || 'Error al actualizar.')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!confirmDelete) { setConfirmDelete(true); return }
    setDeleting(true)
    try {
      await client.delete(`/applications/${application.id}/`)
      onDeleted(application.id)
      onClose()
    } catch {
      setError('No se pudo eliminar la postulación.')
    } finally {
      setDeleting(false)
    }
  }

  if (!application) return null

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Editar postulación">
      <form onSubmit={handleSubmit}>

        <div className="form-group">
          <label>Cargo / Título</label>
          <input value={form.title} onChange={set('title')} />
        </div>

        <div className="form-group">
          <label>Empresa</label>
          <select value={form.company_id} onChange={set('company_id')}>
            <option value="">Sin empresa</option>
            {companies.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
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
            <input value={form.salary_range} onChange={set('salary_range')} />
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
            style={{ resize: 'vertical' }}
          />
        </div>

        {error && (
          <p style={{ color: '#f87171', fontSize: '0.8125rem', marginBottom: '1rem' }}>{error}</p>
        )}

        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-danger"
            onClick={handleDelete}
            disabled={deleting}
          >
            {confirmDelete ? (deleting ? 'Eliminando…' : '¿Confirmar?') : 'Eliminar'}
          </button>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button type="button" className="btn btn-ghost" onClick={onClose}>Cancelar</button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Guardando…' : 'Guardar cambios'}
            </button>
          </div>
        </div>
      </form>
    </Modal>
  )
}
