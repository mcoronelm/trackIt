import client from './client'

export const getApplications = async (params = {}) => {
  const { data } = await client.get('/applications/', { params })
  return data
}

export const getApplication = async (id) => {
  const { data } = await client.get(`/applications/${id}/`)
  return data
}

export const createApplication = async (payload) => {
  const { data } = await client.post('/applications/', payload)
  return data
}

export const updateApplication = async (id, payload) => {
  const { data } = await client.put(`/applications/${id}/`, payload)
  return data
}

export const patchApplication = async (id, payload) => {
  const { data } = await client.patch(`/applications/${id}/`, payload)
  return data
}

export const deleteApplication = async (id) => {
  await client.delete(`/applications/${id}/`)
}
