export const STORAGE_URL = 'http://127.0.0.1:8000/storage/'

export const formatRupiah = (angka) => {
  if (!angka) return 'Rp 0'
  return 'Rp ' + Number(angka).toLocaleString('id-ID')
}

export const formatGambar = (
  path,
  fallback = 'https://placehold.co/400x400?text=No+Image'
) => {
  return path ? `${STORAGE_URL}${path}` : fallback
}

export const getApiErrorMessage = (error, fallback = 'Terjadi kesalahan.') => {
  const errors = error.response?.data?.errors
  if (errors) return Object.values(errors)[0][0]
  return error.response?.data?.message || fallback
}

export const MESSAGES = {
  auth: {
    loginGagal: 'Email atau password salah.',
    registerGagal: 'Registrasi gagal.',
  },
  produk: {
    gagalMuat: 'Gagal memuat data produk.',
    tidakDitemukan: 'Data produk tidak ditemukan.',
    gagalTambah: 'Gagal menambah produk.',
    berhasilTambah: 'Produk berhasil ditambah.',
    gagalUbah: 'Gagal memperbarui produk.',
    berhasilUbah: 'Produk berhasil diperbarui.',
    gagalHapus: 'Gagal menghapus produk.',
    berhasilHapus: 'Produk berhasil dihapus.',
  },
  kategori: {
    gagalMuat: 'Gagal memuat data kategori.',
    tidakDitemukan: 'Data kategori tidak ditemukan.',
    gagalTambah: 'Gagal menambah kategori.',
    berhasilTambah: 'Kategori berhasil ditambah.',
    gagalUbah: 'Gagal mengubah kategori.',
    berhasilUbah: 'Kategori berhasil diperbarui.',
    gagalHapus: 'Gagal menghapus kategori.',
    berhasilHapus: 'Kategori berhasil dihapus.',
  },
  brand: {
    gagalMuat: 'Gagal memuat data brand.',
    tidakDitemukan: 'Data brand tidak ditemukan.',
    gagalTambah: 'Gagal menambah brand.',
    berhasilTambah: 'Brand berhasil ditambah.',
    gagalUbah: 'Gagal mengubah brand.',
    berhasilUbah: 'Brand berhasil diperbarui.',
    gagalHapus: 'Gagal menghapus brand.',
    berhasilHapus: 'Brand berhasil dihapus.',
  },
  pemesanan: {
    gagalMuat: 'Gagal memuat data pemesanan.',
    tidakDitemukan: 'Data pemesanan tidak ditemukan.',
    gagalTambah: 'Gagal menambah pemesanan.',
    berhasilTambah: 'Pemesanan berhasil ditambah.',
    gagalUbah: 'Gagal memperbarui pemesanan.',
    berhasilUbah: 'Pemesanan berhasil diperbarui.',
    gagalHapus: 'Gagal menghapus pemesanan.',
    berhasilHapus: 'Pemesanan berhasil dihapus.',
  },
  beranda: {
    gagalMuat: 'Gagal memuat data beranda.',
    gagalDetail: 'Gagal memuat detail beranda.',
    maksimalGambar: 'Maksimal hanya boleh mengupload 3 foto!',
    berhasilSimpan: 'Konten beranda berhasil disimpan!',
    periksaField: 'Periksa kembali field yang wajib diisi.',
    gagalSimpan: 'Terjadi kesalahan, gagal menyimpan.',
    berhasilHapus: 'Data beranda berhasil dihapus.',
    gagalHapus: 'Gagal menghapus data beranda.',
  },
}
