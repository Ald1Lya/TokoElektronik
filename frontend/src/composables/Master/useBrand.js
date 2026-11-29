import { ref } from 'vue'
import router from '../../Router'
import {
  getBrandApi,
  getBrandByIdApi,
  createBrandApi,
  updateBrandApi,
  deleteBrandApi,
} from '../../Api/brand.api'

export function useBrand() {
  const brands = ref([])
  const isLoading = ref(false)
  const errorMessage = ref('')
  const pagination = ref({
    current_page: 1,
    last_page: 1,
    total: 0,
    from: 1,
  })

  // READ ALL
  async function fetchBrand(page = 1) {
    isLoading.value = true
    errorMessage.value = ''
    try {
      const response = await getBrandApi(page)
      const paginator = response.data.data

      brands.value = paginator.data
      pagination.value = {
        current_page: paginator.current_page,
        last_page: paginator.last_page,
        total: paginator.total,
        from: paginator.from || 1,
      }
    } catch (error) {
      errorMessage.value = 'Gagal memuat data brand.'
    } finally {
      isLoading.value = false
    }
  }

  // READ BY ID (Untuk halaman Edit)
  async function fetchBrandById(id) {
    isLoading.value = true
    try {
      const response = await getBrandByIdApi(id)
      return response.data.data
    } catch (error) {
      errorMessage.value = 'Data brand tidak ditemukan.'
      return null
    } finally {
      isLoading.value = false
    }
  }

  // CREATE
  async function tambahBrand(form) {
    isLoading.value = true
    errorMessage.value = ''
    try {
      await createBrandApi(form)
      router.push({ name: 'admin.brand' }) // Langsung balik ke tabel
    } catch (error) {
      const errors = error.response?.data?.errors
      errorMessage.value = errors
        ? Object.values(errors)[0][0]
        : (error.response?.data?.message || 'Gagal menambah brand.')
    } finally {
      isLoading.value = false
    }
  }

  // UPDATE
  async function ubahBrand(id, form) {
    isLoading.value = true
    errorMessage.value = ''
    try {
      await updateBrandApi(id, form)
      router.push({ name: 'admin.brand' }) // Langsung balik ke tabel
    } catch (error) {
      const errors = error.response?.data?.errors
      errorMessage.value = errors
        ? Object.values(errors)[0][0]
        : (error.response?.data?.message || 'Gagal mengubah brand.')
    } finally {
      isLoading.value = false
    }
  }

  // DELETE (Tanpa confirm() bawaan browser)
  async function hapusBrand(id) {
    try {
      await deleteBrandApi(id)
      await fetchBrand(pagination.value.current_page)
    } catch (error) {
      errorMessage.value = error.response?.data?.message || 'Gagal menghapus brand.'
    }
  }

  return {
    brands,
    isLoading,
    pagination,
    errorMessage,
    fetchBrand,
    fetchBrandById,
    tambahBrand,
    ubahBrand,
    hapusBrand,
  }
}
