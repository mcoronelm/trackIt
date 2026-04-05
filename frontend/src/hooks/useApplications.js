import { useState, useEffect, useCallback } from 'react'
import * as api from '../api/applications'

export function useApplications() {
  const [applications, setApplications] = useState([])
  const [loading, setLoading]           = useState(true)
  const [error, setError]               = useState(null)

  const fetchAll = useCallback(async () => {
    try {
      setLoading(true)
      const data = await api.getApplications()
      setApplications(data)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchAll() }, [fetchAll])

  const addApplication = useCallback(async (payload) => {
    const created = await api.createApplication(payload)
    setApplications(prev => [created, ...prev])
    return created
  }, [])

  const updateApplication = useCallback(async (id, payload) => {
    const updated = await api.updateApplication(id, payload)
    setApplications(prev => prev.map(a => a.id === id ? updated : a))
    return updated
  }, [])

  const moveApplication = useCallback(async (id, newStatus) => {
    // Optimistic update
    setApplications(prev =>
      prev.map(a => a.id === id ? { ...a, status: newStatus } : a)
    )
    try {
      await api.patchApplication(id, { status: newStatus })
    } catch {
      // Rollback on failure
      fetchAll()
    }
  }, [fetchAll])

  const deleteApplication = useCallback(async (id) => {
    await api.deleteApplication(id)
    setApplications(prev => prev.filter(a => a.id !== id))
  }, [])

  return {
    applications,
    loading,
    error,
    fetchAll,
    addApplication,
    updateApplication,
    moveApplication,
    deleteApplication,
  }
}
