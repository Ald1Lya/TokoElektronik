import { ref } from 'vue'
import router from '../../Router'
import {
  getKategoriApi,
  getKategoriByIdApi,
  createKategoriApi,
  updateKategoriApi,
  deleteKategoriApi,
} from '../../Api/kategori.api'

export function useKategori() {
  const kategoris = ref([])
  const isLoading = ref(false)
  const errorMessage = ref('')
  const pagination = ref({
    current_page: 1,
    last_page: 1,
    total: 0,
    from: 1,
  })

  // READ ALL
async function fetchKategori(page = 1, all = false) {
  isLoading.value = true
  errorMessage.value = ''
  try {
    const params = all ? { all: 1 } : { page }
    const response = await getKategoriApi(params)
    const paginator = response.data.data

    if (Array.isArray(paginator)) {
      // Jika pakai ?all=1 (untuk dropdown)
      kategoris.value = paginator
    } else {
      // Jika pakai pagination (untuk tabel admin kategori)
      kategoris.value = paginator.data
      pagination.value = {
        current_page: paginator.current_page,
        last_page: paginator.last_page,
        total: paginator.total,
        from: paginator.from || 1,
      }
    }
  } catch (error) {
    errorMessage.value = 'Gagal memuat data kategori.'
  } finally {
    isLoading.value = false
  }
}



  // READ BY ID (Untuk halaman Edit)
  async function fetchKategoriById(id) {
    isLoading.value = true
    try {
      const response = await getKategoriByIdApi(id)
      return response.data.data
    } catch (error) {
      errorMessage.value = 'Data kategori tidak ditemukan.'
      return null
    } finally {
      isLoading.value = false
    }
  }

  // CREATE
  async function tambahKategori(form) {
    isLoading.value = true
    errorMessage.value = ''
    try {
      await createKategoriApi(form)
      router.push({ name: 'admin.kategori' })
    } catch (error) {
      const errors = error.response?.data?.errors
      errorMessage.value = errors
        ? Object.values(errors)[0][0]
        : (error.response?.data?.message || 'Gagal menambah kategori.')
    } finally {
      isLoading.value = false
    }
  }

  // UPDATE
  async function ubahKategori(id, form) {
    isLoading.value = true
    errorMessage.value = ''
    try {
      await updateKategoriApi(id, form)
      router.push({ name: 'admin.kategori' })
    } catch (error) {
      const errors = error.response?.data?.errors
      errorMessage.value = errors
        ? Object.values(errors)[0][0]
        : (error.response?.data?.message || 'Gagal mengubah kategori.')
    } finally {
      isLoading.value = false
    }
  }

  // DELETE
  async function hapusKategori(id) {
    try {
      await deleteKategoriApi(id)
      await fetchKategori()
    } catch (error) {
      errorMessage.value = error.response?.data?.message || 'Gagal menghapus kategori.'
    }
  }

  return {
    kategoris,
    isLoading,
    pagination,
    errorMessage,
    fetchKategori,
    fetchKategoriById,
    tambahKategori,
    ubahKategori,
    hapusKategori,
  }
}