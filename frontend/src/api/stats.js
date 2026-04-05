import client from './client'

export const getStats = async () => {
  const { data } = await client.get('/stats/')
  return data
  /*
    Expected shape from backend:
    {
      total: 32,
      active: 8,
      response_rate: 43,   // %
      avg_days: 5,
      by_status: {
        wishlist: 4,
        applied: 12,
        interview_1: 5,
        technical: 3,
        offer: 2,
        rejected: 5,
        accepted: 1,
      }
    }
  */
}
