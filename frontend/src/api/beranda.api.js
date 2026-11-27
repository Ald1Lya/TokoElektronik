import api from './axios.js'

// Mengambil 1 data beranda untuk publik / user (tanpa login)
export const getPublicBerandaApi = () => {
  return api.get('/beranda')
}






// Mengambil 1 data beranda (index admin)
export const getBerandaApi = () => {
  return api.get('/admin/beranda')
}
// Mengambil berdasarkan ID (opsional, jika dibutuhkan)
export const getBerandaByIdApi = (id) => {
  return api.get(`/admin/beranda/${id}`)
}
// Simpan sekaligus Update data beranda (menggunakan store + updateOrCreate)
export const createBerandaApi = (data) => {
  return api.post('/admin/beranda', data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
}
// Jika tetap ingin memisahkan fungsi update (PUT) secara eksplisit:
export const updateBerandaApi = (id, data) => {
  data.append('_method', 'PUT')
  return api.post(`/admin/beranda/${id}`, data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
}
// Hapus data beranda
export const deleteBerandaApi = (id) => {
  return api.delete(`/admin/beranda/${id}`)
}


