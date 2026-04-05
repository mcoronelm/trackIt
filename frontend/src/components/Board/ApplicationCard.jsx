import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'
import 'dayjs/locale/es'
import Badge from '../UI/Badge'

dayjs.extend(relativeTime)
dayjs.locale('es')

export default function ApplicationCard({ application, onEdit }) {
  const {
    attributes, listeners, setNodeRef,
    transform, transition, isDragging,
  } = useSortable({ id: application.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  }

  const company = application.job_posting?.company?.name || '—'
  const title   = application.job_posting?.title || 'Sin título'
  const date    = application.applied_date
    ? dayjs(application.applied_date).fromNow()
    : null
  const source  = application.job_posting?.source

  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      onClick={() => onEdit(application)}
      style={{
        ...style,
        background: 'var(--bg2)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius)',
        padding: '0.875rem',
        cursor: 'grab',
        transition: 'border-color 0.15s, box-shadow 0.15s',
        userSelect: 'none',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = 'var(--border-md)'
        e.currentTarget.style.boxShadow   = '0 4px 16px rgba(0,0,0,0.3)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'var(--border)'
        e.currentTarget.style.boxShadow   = 'none'
      }}
    >
      {/* Company */}
      <div style={{ fontSize: '0.75rem', color: 'var(--text-3)', marginBottom: '0.25rem', letterSpacing: '0.02em' }}>
        {company.toUpperCase()}
      </div>

      {/* Job title */}
      <div style={{ fontWeight: 500, fontSize: '0.875rem', lineHeight: 1.4, marginBottom: '0.625rem', color: 'var(--text)' }}>
        {title}
      </div>

      {/* Footer */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.4rem' }}>
        <Badge status={application.status} size="sm" />
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          {source && (
            <span style={{ fontSize: '0.6875rem', color: 'var(--text-3)' }}>{source}</span>
          )}
          {date && (
            <span style={{ fontSize: '0.6875rem', color: 'var(--text-3)' }}>{date}</span>
          )}
        </div>
      </div>

      {/* Notes preview */}
      {application.notes && (
        <div style={{
          marginTop: '0.625rem',
          fontSize: '0.75rem',
          color: 'var(--text-3)',
          borderTop: '1px solid var(--border)',
          paddingTop: '0.5rem',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        }}>
          {application.notes}
        </div>
      )}
    </div>
  )
}
