import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import ApplicationCard from './ApplicationCard'

const COLUMN_META = {
  wishlist:    { label: 'Por aplicar',    dot: '#555' },
  applied:     { label: 'Aplicado',       dot: '#3b82f6' },
  interview_1: { label: 'Entrevista',     dot: '#22c55e' },
  technical:   { label: 'Prueba técnica', dot: '#f59e0b' },
  offer:       { label: 'Oferta',         dot: '#86efac' },
  rejected:    { label: 'Rechazado',      dot: '#ef4444' },
  accepted:    { label: 'Aceptado',       dot: '#2dd4bf' },
}

export default function KanbanColumn({ status, cards, onEditCard }) {
  const { setNodeRef, isOver } = useDroppable({ id: status })
  const meta = COLUMN_META[status] || { label: status, dot: '#555' }

  return (
    <div style={{ minWidth: 230, width: 230, flexShrink: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      {/* Column header */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0.5rem 0.25rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: meta.dot, display: 'inline-block', flexShrink: 0 }} />
          <span style={{ fontSize: '0.8125rem', fontWeight: 500, color: 'var(--text-2)', letterSpacing: '0.02em' }}>
            {meta.label.toUpperCase()}
          </span>
        </div>
        <span style={{
          fontSize: '0.75rem',
          background: 'var(--bg3)',
          color: 'var(--text-3)',
          borderRadius: '99px',
          padding: '0.1rem 0.5rem',
          minWidth: 22, textAlign: 'center',
        }}>
          {cards.length}
        </span>
      </div>

      {/* Drop zone */}
      <div
        ref={setNodeRef}
        style={{
          flex: 1,
          minHeight: 80,
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem',
          padding: '0.5rem',
          borderRadius: 'var(--radius)',
          background: isOver ? 'rgba(124,106,245,0.06)' : 'transparent',
          border: isOver ? '1px dashed var(--accent-dim)' : '1px dashed transparent',
          transition: 'all 0.15s',
        }}
      >
        <SortableContext items={cards.map(c => c.id)} strategy={verticalListSortingStrategy}>
          {cards.map(card => (
            <ApplicationCard key={card.id} application={card} onEdit={onEditCard} />
          ))}
        </SortableContext>

        {cards.length === 0 && (
          <div style={{
            textAlign: 'center',
            color: 'var(--text-3)',
            fontSize: '0.75rem',
            padding: '1.5rem 0',
          }}>
            Vacío
          </div>
        )}
      </div>
    </div>
  )
}
