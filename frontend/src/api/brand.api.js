import api from './axios.js'


// ===== PUBLIK =====
export const getPublicBrandApi = () => {
  return api.get('/brand')
}


// Admin 
export const getBrandApi = (page = 1) => {
  return api.get('/admin/brand', { params: { page } })
}
export const getBrandByIdApi = (id) => api.get(`/admin/brand/${id}`)  
export const createBrandApi = (data) => api.post('/admin/brand', data)
export const updateBrandApi = (id, data) => api.put(`/admin/brand/${id}`, data)
export const deleteBrandApi = (id) => api.delete(`/admin/brand/${id}`)

