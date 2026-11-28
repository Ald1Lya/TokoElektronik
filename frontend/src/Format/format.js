export const STORAGE_URL = 'http://127.0.0.1:8000/storage/'

export const formatRupiah = (angka) => {
  if (!angka) return 'Rp 0'
  return 'Rp ' + Number(angka).toLocaleString('id-ID')
}

export const getApiErrorMessage = (error, fallback = 'Terjadi kesalahan.') => {
  const errors = error.response?.data?.errors
  if (errors) return Object.values(errors)[0][0]
  return error.response?.data?.message || fallback
}