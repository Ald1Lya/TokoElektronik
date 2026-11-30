import { ref } from 'vue'
import {
  getBerandaApi,
  getBerandaByIdApi,
  createBerandaApi,
  deleteBerandaApi,
} from '../../Api/beranda.api'
import { MESSAGES, showToast } from '../../Format/format.js'

export function useBeranda() {
  const beranda = ref(null)
  const loading = ref(false)
  const errors = ref({})

  const message = ref('')
  const messageType = ref('success') // 'success' | 'error'

  const showMessage = (type, text, duration = 3000) => {
    messageType.value = type
    message.value = text
    showToast(text, type, duration)
    setTimeout(() => {
      message.value = ''
    }, duration)
  }

  // State form disesuaikan dengan kolom tabel berandas
  const form = ref({
    id: null,
    bannerjudul: '',
    bannerparagraf: '',
    gambar: [],          // Array (maksimal 3 file baru)
    old_gambar: [],      // Array (preview 3 foto lama)
    background: null,    // Single File (1 foto baru)
    old_background: '',  // String (preview 1 foto lama)
    sistemgrading1: '',
    sistemgrading2: '',
    sistemgrading3: '',
    testimoni1: '',
    testimoni2: '',
    testimoni3: '',
  })

  // 1. Ambil data beranda (1 baris) dan langsung isi ke form
  const fetchBeranda = async () => {
    loading.value = true
    try {
      const response = await getBerandaApi()
      const data = response.data.data
      beranda.value = data

      if (data) {
        form.value.id = data.id
        form.value.bannerjudul = data.bannerjudul || ''
        form.value.bannerparagraf = data.bannerparagraf || ''
        form.value.old_gambar = Array.isArray(data.gambar) ? data.gambar : [] //array untuk data gambar lebih dari 1
        form.value.old_background = data.background || '' // String, bukan array
        form.value.sistemgrading1 = data.sistemgrading1 || ''
        form.value.sistemgrading2 = data.sistemgrading2 || ''
        form.value.sistemgrading3 = data.sistemgrading3 || ''
        form.value.testimoni1 = data.testimoni1 || ''
        form.value.testimoni2 = data.testimoni2 || ''
        form.value.testimoni3 = data.testimoni3 || ''
      }
    } catch (error) {
      console.error('Gagal mengambil data beranda:', error)
      showMessage('error', MESSAGES.beranda.gagalMuat)
    } finally {
      loading.value = false
    }
  }

  // 2. Ambil berdasarkan ID (opsional)
  const fetchBerandaById = async (id) => {
    loading.value = true
    try {
      const response = await getBerandaByIdApi(id)
      const data = response.data.data
      if (data) {
        form.value = {
          ...data,
          gambar: [],
          old_gambar: Array.isArray(data.gambar) ? data.gambar : [],
          background: null,
          old_background: data.background || '',
        }
      }
    } catch (error) {
      console.error('Gagal mengambil detail beranda:', error)
      showMessage('error', MESSAGES.beranda.gagalDetail)
    } finally {
      loading.value = false
    }
  }

  // 3A. Handler input file gambar (maksimal 3 foto)
  const handleFileUpload = (event) => {
    const files = Array.from(event.target.files)

    if (files.length > 3) {
      showMessage('error', MESSAGES.beranda.maksimalGambar)
      event.target.value = ''
      form.value.gambar = []
      return
    }
    form.value.gambar = files
  }

  // 3B. Handler input file background (1 foto)
  const handleBackgroundUpload = (event) => {
    const file = event.target.files[0]
    if (file) {
      form.value.background = file
    }
  }

  // 4. Simpan / Update
  const submitBeranda = async () => {
    loading.value = true
    errors.value = {}
    message.value = ''

    try {
      const formData = new FormData()
      formData.append('bannerjudul', form.value.bannerjudul)
      formData.append('bannerparagraf', form.value.bannerparagraf)
      formData.append('sistemgrading1', form.value.sistemgrading1)
      formData.append('sistemgrading2', form.value.sistemgrading2)
      formData.append('sistemgrading3', form.value.sistemgrading3)
      formData.append('testimoni1', form.value.testimoni1)
      formData.append('testimoni2', form.value.testimoni2)
      formData.append('testimoni3', form.value.testimoni3)

      // Masukkan maksimal 3 gambar (array)
      if (form.value.gambar.length > 0) {
        form.value.gambar.forEach((file) => {
          formData.append('gambar[]', file)
        })
      }

      // Masukkan 1 gambar background (single)
      if (form.value.background) {
        formData.append('background', form.value.background)
      }

      await createBerandaApi(formData)

      await fetchBeranda()
      form.value.gambar = []
      form.value.background = null

    showMessage('success', MESSAGES.beranda.berhasilSimpan)
    } catch (error) {
      if (error.response?.status === 422) {
        errors.value = error.response.data.errors
        showMessage('error', MESSAGES.beranda.periksaField)
      } else {
        console.error('Terjadi kesalahan:', error)
        showMessage('error', MESSAGES.beranda.gagalSimpan)
      }
    } finally {
      loading.value = false
    }
  }

  // 5. Hapus data (opsional)
  const deleteBeranda = async (id) => {
    if (!confirm('Yakin ingin menghapus data beranda ini?')) return
    loading.value = true
    try {
      await deleteBerandaApi(id)
      beranda.value = null
      showMessage('success', MESSAGES.beranda.berhasilHapus)
    } catch (error) {
      console.error('Gagal menghapus data:', error)
      showMessage('error', MESSAGES.beranda.gagalHapus)
    } finally {
      loading.value = false
    }
  }

  return {
    beranda,
    form,
    loading,
    errors,
    message,
    messageType,
    fetchBeranda,
    fetchBerandaById,
    handleFileUpload,
    handleBackgroundUpload, // Wajib di-return agar bisa dipanggil di Beranda.vue
    submitBeranda,
    deleteBeranda,
  }
}
