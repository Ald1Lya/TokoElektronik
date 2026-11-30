import api from './axios.js'

// User Pemesanan
export const getPemesananUserApi = (params = {}) => {
  return api.get('/user/pemesanan', { params })
}
export const getPemesananUserByIdApi = (id) => api.get(`/user/pemesanan/${id}`)
export const createPemesananUserApi = (data) => api.post('/user/pemesanan', data, {
  headers: { 'Content-Type': 'multipart/form-data' },
})
export const updatePemesananUserApi = (id, data) => {
  data.append('_method', 'PUT')
  return api.post(`/user/pemesanan/${id}`, data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
}
export const deletePemesananUserApi = (id) => api.delete(`/user/pemesanan/${id}`)
