import { useState, useEffect } from 'react'
import { getCompanies, deleteCompany, updateCompany } from '../api/companies'
import AddCompanyForm from '../components/Forms/AddCompanyForm'
import Modal from '../components/UI/Modal'

function CompanyRow({ company, onEdit, onDelete }) {
  const [deleting, setDeleting] = useState(false)
  const [confirm, setConfirm]   = useState(false)

  const handleDelete = async () => {
    if (!confirm) { setConfirm(true); return }
    setDeleting(true)
    try { await onDelete(company.id) }
    catch { setDeleting(false); setConfirm(false) }
  }

  return (
    <tr
      onMouseEnter={e => e.currentTarget.style.background = 'var(--bg3)'}
      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
      style={{ borderBottom: '1px solid var(--border)', transition: 'background 0.1s' }}
    >
      <td style={{ padding: '0.875rem 1.5rem', fontWeight: 500, fontSize: '0.875rem' }}>
        {company.name}
        {company.url && (
          <a
            href={company.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{ marginLeft: '0.5rem', color: 'var(--accent)', fontSize: '0.75rem' }}
          >
            ↗
          </a>
        )}
      </td>
      <td style={{ padding: '0.875rem 1.5rem', color: 'var(--text-2)', fontSize: '0.875rem' }}>
        {company.sector || '—'}
      </td>
      <td style={{ padding: '0.875rem 1.5rem', color: 'var(--text-3)', fontSize: '0.8125rem', maxWidth: 220, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
        {company.notes || '—'}
      </td>
      <td style={{ padding: '0.875rem 1.5rem' }}>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button className="btn btn-ghost" onClick={() => onEdit(company)} style={{ fontSize: '0.8125rem', padding: '0.3rem 0.7rem' }}>
            Editar
          </button>
          <button className="btn btn-danger" onClick={handleDelete} disabled={deleting} style={{ fontSize: '0.8125rem', padding: '0.3rem 0.7rem' }}>
            {confirm ? (deleting ? '…' : '¿Seguro?') : 'Eliminar'}
          </button>
        </div>
      </td>
    </tr>
  )
}

export default function Companies() {
  const [companies, setCompanies] = useState([])
  const [loading, setLoading]     = useState(true)
  const [showAdd, setShowAdd]     = useState(false)
  const [editTarget, setEditTarget] = useState(null)
  const [editForm, setEditForm]   = useState({})
  const [saving, setSaving]       = useState(false)
  const [search, setSearch]       = useState('')

  useEffect(() => {
    getCompanies()
      .then(setCompanies)
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const handleCreated = (c) => {
    setCompanies(prev => [c, ...prev])
    setShowAdd(false)
  }

  const handleDelete = async (id) => {
    await deleteCompany(id)
    setCompanies(prev => prev.filter(c => c.id !== id))
  }

  const handleEdit = (c) => {
    setEditTarget(c)
    setEditForm({ name: c.name, sector: c.sector || '', url: c.url || '', notes: c.notes || '' })
  }

  const handleSaveEdit = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      const updated = await updateCompany(editTarget.id, editForm)
      setCompanies(prev => prev.map(c => c.id === editTarget.id ? updated : c))
      setEditTarget(null)
    } catch { /* show nothing for now */ }
    finally { setSaving(false) }
  }

  const SECTORS = ['Tecnología','Fintech','E-commerce','Salud','Educación','Logística','Entretenimiento','Consultoría','Gobierno','Otro']

  const filtered = companies.filter(c =>
    !search || c.name.toLowerCase().includes(search.toLowerCase()) || (c.sector || '').toLowerCase().includes(search.toLowerCase())
  )

  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title">Empresas</h1>
          <p style={{ color: 'var(--text-3)', fontSize: '0.875rem', marginTop: '0.2rem' }}>
            {companies.length} empresa{companies.length !== 1 ? 's' : ''} registrada{companies.length !== 1 ? 's' : ''}
          </p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAdd(v => !v)}>
          {showAdd ? 'Cancelar' : '+ Nueva empresa'}
        </button>
      </div>

      {/* Add form */}
      {showAdd && (
        <div style={{ marginBottom: '1.5rem' }}>
          <AddCompanyForm onCreated={handleCreated} onCancel={() => setShowAdd(false)} />
        </div>
      )}

      {/* Search */}
      <div style={{ marginBottom: '1.25rem' }}>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Buscar empresa o sector..."
          style={{ maxWidth: 320 }}
        />
      </div>

      {/* Table */}
      <div style={{
        background: 'var(--bg2)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
      }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border)' }}>
              {['Empresa','Sector','Notas','Acciones'].map(h => (
                <th key={h} style={{ padding: '0.75rem 1.5rem', textAlign: 'left', fontSize: '0.75rem', color: 'var(--text-3)', fontWeight: 500, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={4} style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-3)' }}>Cargando…</td></tr>
            ) : filtered.length === 0 ? (
              <tr><td colSpan={4} style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-3)', fontSize: '0.875rem' }}>
                {search ? 'Sin resultados.' : 'Aún no hay empresas. Agrega una arriba.'}
              </td></tr>
            ) : filtered.map(c => (
              <CompanyRow key={c.id} company={c} onEdit={handleEdit} onDelete={handleDelete} />
            ))}
          </tbody>
        </table>
      </div>

      {/* Edit modal */}
      <Modal isOpen={!!editTarget} onClose={() => setEditTarget(null)} title="Editar empresa">
        <form onSubmit={handleSaveEdit}>
          <div className="form-group">
            <label>Nombre</label>
            <input value={editForm.name || ''} onChange={e => setEditForm(f => ({ ...f, name: e.target.value }))} required />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Sector</label>
              <select value={editForm.sector || ''} onChange={e => setEditForm(f => ({ ...f, sector: e.target.value }))}>
                <option value="">Selecciona...</option>
                {SECTORS.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Sitio web</label>
              <input type="url" value={editForm.url || ''} onChange={e => setEditForm(f => ({ ...f, url: e.target.value }))} placeholder="https://..." />
            </div>
          </div>
          <div className="form-group">
            <label>Notas</label>
            <textarea value={editForm.notes || ''} onChange={e => setEditForm(f => ({ ...f, notes: e.target.value }))} rows={2} style={{ resize: 'vertical' }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
            <button type="button" className="btn btn-ghost" onClick={() => setEditTarget(null)}>Cancelar</button>
            <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Guardando…' : 'Guardar'}</button>
          </div>
        </form>
      </Modal>
    </>
  )
}
