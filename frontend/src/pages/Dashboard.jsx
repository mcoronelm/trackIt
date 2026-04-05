import { useState } from 'react'
import { useApplications } from '../hooks/useApplications'
import KanbanBoard from '../components/Board/KanbanBoard'
import StatsBar from '../components/Stats/StatsBar'
import AddApplicationModal from '../components/Forms/AddApplicationModal'
import EditApplicationModal from '../components/Forms/EditApplicationModal'

export default function Dashboard() {
  const { applications, loading, addApplication, updateApplication, moveApplication, deleteApplication } = useApplications()

  const [showAdd, setShowAdd]         = useState(false)
  const [editTarget, setEditTarget]   = useState(null)
  const [search, setSearch]           = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  // Filter applications
  const filtered = applications.filter(a => {
    const matchSearch = !search
      || a.job_posting?.title?.toLowerCase().includes(search.toLowerCase())
      || a.job_posting?.company?.name?.toLowerCase().includes(search.toLowerCase())
    const matchStatus = filterStatus === 'all' || a.status === filterStatus
    return matchSearch && matchStatus
  })

  const handleCreated = (app) => addApplication(app)  // already added optimistically in hook
  const handleUpdated = (app) => updateApplication(app.id, app)
  const handleDeleted = (id)  => deleteApplication(id)

  return (
    <>
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Tablero</h1>
          <p style={{ color: 'var(--text-3)', fontSize: '0.875rem', marginTop: '0.2rem' }}>
            {applications.length} postulación{applications.length !== 1 ? 'es' : ''} registrada{applications.length !== 1 ? 's' : ''}
          </p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAdd(true)}>
          + Nueva postulación
        </button>
      </div>

      {/* Stats */}
      <StatsBar />

      {/* Filters */}
      <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Buscar por cargo o empresa..."
          style={{ maxWidth: 280 }}
        />
        <select
          value={filterStatus}
          onChange={e => setFilterStatus(e.target.value)}
          style={{ maxWidth: 180 }}
        >
          <option value="all">Todos los estados</option>
          <option value="wishlist">Por aplicar</option>
          <option value="applied">Aplicado</option>
          <option value="interview_1">Entrevista</option>
          <option value="technical">Prueba técnica</option>
          <option value="offer">Oferta</option>
          <option value="rejected">Rechazado</option>
          <option value="accepted">Aceptado</option>
        </select>
      </div>

      {/* Board */}
      {loading ? (
        <div style={{ color: 'var(--text-3)', paddingTop: '2rem', textAlign: 'center' }}>
          Cargando tablero…
        </div>
      ) : (
        <KanbanBoard
          applications={filtered}
          onMove={moveApplication}
          onEditCard={setEditTarget}
        />
      )}

      {/* Modals */}
      <AddApplicationModal
        isOpen={showAdd}
        onClose={() => setShowAdd(false)}
        onCreated={handleCreated}
      />
      <EditApplicationModal
        isOpen={!!editTarget}
        onClose={() => setEditTarget(null)}
        application={editTarget}
        onUpdated={handleUpdated}
        onDeleted={handleDeleted}
      />
    </>
  )
}
