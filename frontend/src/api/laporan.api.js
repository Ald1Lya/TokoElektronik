import api from './axios.js'

// Admin Laporan Pemesanan
export const getLaporanApi = (params = {}) => {
  return api.get('/admin/laporan', { params })
}
