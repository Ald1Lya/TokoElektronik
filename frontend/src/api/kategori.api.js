import api from './axios.js'







// Admin Kategori
export const getKategoriApi = (params = {}) => {
  return api.get('/admin/kategori', { params })
}
export const getKategoriByIdApi = (id) => api.get(`/admin/kategori/${id}`)  
export const createKategoriApi = (data) => api.post('/admin/kategori', data)
export const updateKategoriApi = (id, data) => api.put(`/admin/kategori/${id}`, data)
export const deleteKategoriApi = (id) => api.delete(`/admin/kategori/${id}`)

