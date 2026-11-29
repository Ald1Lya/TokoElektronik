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
export const updateBrandApi = (id, data) => {
  data.append('_method', 'PUT')
  return api.post(`/admin/brand/${id}`, data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
}
export const deleteBrandApi = (id) => api.delete(`/admin/brand/${id}`)

