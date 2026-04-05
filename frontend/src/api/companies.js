import client from './client'

export const getCompanies = async () => {
  const { data } = await client.get('/companies/')
  return data
}

export const getCompany = async (id) => {
  const { data } = await client.get(`/companies/${id}/`)
  return data
}

export const createCompany = async (payload) => {
  const { data } = await client.post('/companies/', payload)
  return data
}

export const updateCompany = async (id, payload) => {
  const { data } = await client.put(`/companies/${id}/`, payload)
  return data
}

export const deleteCompany = async (id) => {
  await client.delete(`/companies/${id}/`)
}
