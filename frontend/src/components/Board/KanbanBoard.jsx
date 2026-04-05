import { useState } from 'react'
import {
  DndContext, DragOverlay, closestCenter,
  PointerSensor, useSensor, useSensors,
} from '@dnd-kit/core'
import KanbanColumn from './KanbanColumn'
import ApplicationCard from './ApplicationCard'

const COLUMNS = ['wishlist','applied','interview_1','technical','offer','rejected','accepted']

export default function KanbanBoard({ applications, onMove, onEditCard }) {
  const [activeApp, setActiveApp] = useState(null)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  )

  const handleDragStart = ({ active }) => {
    setActiveApp(applications.find(a => a.id === active.id) || null)
  }

  const handleDragEnd = ({ active, over }) => {
    setActiveApp(null)
    if (!over) return

    // `over.id` is either a column id (string) or a card id (number/string)
    const app = applications.find(a => a.id === active.id)
    if (!app) return

    // Determine target column
    let targetStatus = null
    if (COLUMNS.includes(over.id)) {
      targetStatus = over.id
    } else {
      const overApp = applications.find(a => a.id === over.id)
      if (overApp) targetStatus = overApp.status
    }

    if (targetStatus && targetStatus !== app.status) {
      onMove(app.id, targetStatus)
    }
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div style={{
        display: 'flex',
        gap: '0.75rem',
        overflowX: 'auto',
        paddingBottom: '1rem',
        alignItems: 'flex-start',
      }}>
        {COLUMNS.map(status => (
          <KanbanColumn
            key={status}
            status={status}
            cards={applications.filter(a => a.status === status)}
            onEditCard={onEditCard}
          />
        ))}
      </div>

      {/* Ghost card while dragging */}
      <DragOverlay>
        {activeApp ? (
          <div style={{ transform: 'rotate(2deg)', opacity: 0.9 }}>
            <ApplicationCard application={activeApp} onEdit={() => {}} />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  )
}
