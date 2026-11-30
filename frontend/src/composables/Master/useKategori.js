import { ref } from 'vue'
import router from '../../Router'
import {
  getKategoriApi,
  getKategoriByIdApi,
  createKategoriApi,
  updateKategoriApi,
  deleteKategoriApi,
} from '../../Api/kategori.api'
import { getApiErrorMessage, MESSAGES, createMessageRef } from '../../Format/format.js'

const successMessage = createMessageRef('success')

export function useKategori() {
  const kategoris = ref([])
  const isLoading = ref(false)
  const errorMessage = createMessageRef('error')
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
        kategoris.value = paginator
      } else {
        kategoris.value = paginator.data
        pagination.value = {
          current_page: paginator.current_page,
          last_page: paginator.last_page,
          total: paginator.total,
          from: paginator.from || 1,
        }
      }
    } catch (error) {
      errorMessage.value = getApiErrorMessage(error, MESSAGES.kategori.gagalMuat)
    } finally {
      isLoading.value = false
    }
  }

  // READ BY ID (Untuk halaman Edit)
  async function fetchKategoriById(id) {
    isLoading.value = true
    errorMessage.value = ''
    try {
      const response = await getKategoriByIdApi(id)
      return response.data.data
    } catch (error) {
      errorMessage.value = getApiErrorMessage(error, MESSAGES.kategori.tidakDitemukan)
      return null
    } finally {
      isLoading.value = false
    }
  }

  // CREATE
  async function tambahKategori(form) {
    isLoading.value = true
    errorMessage.value = ''
    successMessage.value = ''
    try {
      await createKategoriApi(form)
      successMessage.value = MESSAGES.kategori.berhasilTambah
      router.push({ name: 'admin.kategori' })
    } catch (error) {
      errorMessage.value = getApiErrorMessage(error, MESSAGES.kategori.gagalTambah)
    } finally {
      isLoading.value = false
    }
  }

  // UPDATE
  async function ubahKategori(id, form) {
    isLoading.value = true
    errorMessage.value = ''
    successMessage.value = ''
    try {
      await updateKategoriApi(id, form)
      successMessage.value = MESSAGES.kategori.berhasilUbah
      router.push({ name: 'admin.kategori' })
    } catch (error) {
      errorMessage.value = getApiErrorMessage(error, MESSAGES.kategori.gagalUbah)
    } finally {
      isLoading.value = false
    }
  }

  // DELETE
  async function hapusKategori(id) {
    isLoading.value = true
    errorMessage.value = ''
    successMessage.value = ''
    try {
      await deleteKategoriApi(id)
      successMessage.value = MESSAGES.kategori.berhasilHapus
      await fetchKategori()
    } catch (error) {
      errorMessage.value = getApiErrorMessage(error, MESSAGES.kategori.gagalHapus)
    } finally {
      isLoading.value = false
    }
  }

  return {
    kategoris,
    isLoading,
    pagination,
    errorMessage,
    successMessage,
    fetchKategori,
    fetchKategoriById,
    tambahKategori,
    ubahKategori,
    hapusKategori,
  }
}
