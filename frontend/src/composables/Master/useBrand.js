import { ref } from 'vue'
import router from '../../Router'
import {
  getBrandApi,
  getBrandByIdApi,
  createBrandApi,
  updateBrandApi,
  deleteBrandApi,
} from '../../Api/brand.api'
import { getApiErrorMessage, MESSAGES, createMessageRef } from '../../Format/format.js'

const successMessage = createMessageRef('success')

export function useBrand() {
  const brands = ref([])
  const isLoading = ref(false)
  const errorMessage = createMessageRef('error')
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
      errorMessage.value = getApiErrorMessage(error, MESSAGES.brand.gagalMuat)
    } finally {
      isLoading.value = false
    }
  }

  // READ BY ID (Untuk halaman Edit)
  async function fetchBrandById(id) {
    isLoading.value = true
    errorMessage.value = ''
    try {
      const response = await getBrandByIdApi(id)
      return response.data.data
    } catch (error) {
      errorMessage.value = getApiErrorMessage(error, MESSAGES.brand.tidakDitemukan)
      return null
    } finally {
      isLoading.value = false
    }
  }

  // CREATE
  async function tambahBrand(form) {
    isLoading.value = true
    errorMessage.value = ''
    successMessage.value = ''
    try {
      await createBrandApi(form)
      successMessage.value = MESSAGES.brand.berhasilTambah
      router.push({ name: 'admin.brand' })
    } catch (error) {
      errorMessage.value = getApiErrorMessage(error, MESSAGES.brand.gagalTambah)
    } finally {
      isLoading.value = false
    }
  }

  // UPDATE
  async function ubahBrand(id, form) {
    isLoading.value = true
    errorMessage.value = ''
    successMessage.value = ''
    try {
      await updateBrandApi(id, form)
      successMessage.value = MESSAGES.brand.berhasilUbah
      router.push({ name: 'admin.brand' })
    } catch (error) {
      errorMessage.value = getApiErrorMessage(error, MESSAGES.brand.gagalUbah)
    } finally {
      isLoading.value = false
    }
  }

  // DELETE
  async function hapusBrand(id) {
    isLoading.value = true
    errorMessage.value = ''
    successMessage.value = ''
    try {
      await deleteBrandApi(id)
      successMessage.value = MESSAGES.brand.berhasilHapus
      await fetchBrand(pagination.value.current_page)
    } catch (error) {
      errorMessage.value = getApiErrorMessage(error, MESSAGES.brand.gagalHapus)
    } finally {
      isLoading.value = false
    }
  }

  return {
    brands,
    isLoading,
    pagination,
    errorMessage,
    successMessage,
    fetchBrand,
    fetchBrandById,
    tambahBrand,
    ubahBrand,
    hapusBrand,
  }
}
