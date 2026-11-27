import api from './axios.js'

// BENAR: mengirim ?page=1&search=...
export const getPublicProdukApi = (params) => {
  return api.get('/produk', { params })
}


// Admin Produk
export const getProdukApi = (params = {}) => api.get('/admin/produk', { params })
export const getProdukByIdApi = (id) => api.get(`/admin/produk/${id}`)
export const createProdukApi = (data) => api.post('/admin/produk', data, {
  headers: { 'Content-Type': 'multipart/form-data' },
})
export const updateProdukApi = (id, data) => {
  data.append('_method', 'PUT')
  return api.post(`/admin/produk/${id}`, data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
}
export const deleteProdukApi = (id) => api.delete(`/admin/produk/${id}`)