import { createApp, h, ref, watch } from 'vue'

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

export const formatTanggal = (tanggal) => {
  if (!tanggal) return '-'
  return new Date(tanggal).toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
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
  laporan: {
    gagalMuat: 'Gagal memuat data laporan.',
  },
}

// ============================================================
// TOAST GLOBAL — seluruhnya ditangani di file ini
// ============================================================

const toast = ref(null)
let toastTimer
let toastApp

const TOAST_STYLE = `
@keyframes __toast_in {
  from { opacity: 0; transform: translateY(-8px); }
  to { opacity: 1; transform: translateY(0); }
}
.__toast {
  position: fixed;
  top: 80px;
  right: 20px;
  z-index: 9999;
  display: flex;
  align-items: flex-start;
  gap: 10px;
  max-width: 360px;
  padding: 12px 16px;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(15, 23, 42, 0.12);
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  animation: __toast_in 0.2s ease;
}
.__toast-success {
  border: 1px solid #a7f3d0;
  background: #ecfdf5;
  color: #047857;
}
.__toast-error {
  border: 1px solid #fecaca;
  background: #fef2f2;
  color: #b91c1c;
}
.__toast p {
  margin: 0;
  line-height: 1.4;
}
.__toast button {
  margin-left: auto;
  border: 0;
  background: transparent;
  color: inherit;
  cursor: pointer;
  font-size: 18px;
  line-height: 1;
  opacity: 0.6;
}
.__toast button:hover { opacity: 1; }
`

function mountToastHost() {
  if (toastApp || typeof document === 'undefined') return

  const style = document.createElement('style')
  style.textContent = TOAST_STYLE
  document.head.appendChild(style)

  const host = document.createElement('div')
  document.body.appendChild(host)

  const ToastHost = {
    setup() {
      const close = () => {
        toast.value = null
      }

      return () => {
        const current = toast.value
        if (!current) return null

        const isError = current.type === 'error'

        return h(
          'div',
          {
            class: ['__toast', isError ? '__toast-error' : '__toast-success'],
            role: 'status',
          },
          [
            h('span', null, isError ? '⚠' : '✓'),
            h('p', null, current.message),
            h(
              'button',
              {
                type: 'button',
                'aria-label': 'Tutup notifikasi',
                onClick: close,
              },
              '×'
            ),
          ]
        )
      }
    },
  }

  toastApp = createApp(ToastHost)
  toastApp.mount(host)
}

export { toast }

export const showToast = (message, type = 'success', duration = 3000) => {
  if (!message || typeof document === 'undefined') return

  mountToastHost()
  clearTimeout(toastTimer)
  toast.value = { type, message }

  toastTimer = setTimeout(() => {
    toast.value = null
  }, duration)
}

// Ref pesan biasa + otomatis memunculkan toast dan mengosongkan diri
export const createMessageRef = (type = 'error', duration = 3000) => {
  const message = ref('')
  let timer

  watch(message, (value) => {
    clearTimeout(timer)
    if (!value) return

    showToast(value, type, duration)
    timer = setTimeout(() => {
      message.value = ''
    }, duration)
  })

  return message
}
