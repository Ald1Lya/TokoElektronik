import api from './axios.js'

// Admin Pemesanan
export const getPemesananAdminApi = (params = {}) => {
  return api.get('/admin/pemesanan', { params })
}

export const updatePemesananAdminApi = (id, data) => {
  return api.patch(`/admin/pemesanan/${id}`, data)
}
