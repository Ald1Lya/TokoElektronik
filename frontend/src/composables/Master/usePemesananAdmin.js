import { ref } from 'vue'
import { getPemesananAdminApi, updatePemesananAdminApi } from '../../Api/pemesananadmin.js'
import { getApiErrorMessage, MESSAGES, createMessageRef } from '../../Format/format.js'

const filterAwal = () => ({
  search: '',
  status: '',
})

export function usePemesananAdmin() {
  const pemesanans = ref([])
  const pagination = ref({
    current_page: 1,
    last_page: 1,
    total: 0,
    from: 1,
  })
  const filters = ref(filterAwal())
  const isLoading = ref(false)
  const errorMessage = createMessageRef('error')
  const successMessage = createMessageRef('success')

  // Ambil daftar pemesanan seluruh user (pagination + filter)
  async function fetchPemesanan(page = 1) {
    isLoading.value = true
    errorMessage.value = ''

    try {
      const params = { page }
      Object.entries(filters.value).forEach(([key, value]) => {
        if (value) params[key] = value
      })

      const response = await getPemesananAdminApi(params)
      const paginator = response.data.data

      pemesanans.value = paginator.data
      pagination.value = {
        current_page: paginator.current_page,
        last_page: paginator.last_page,
        total: paginator.total,
        from: paginator.from || 1,
      }
    } catch (error) {
      errorMessage.value = getApiErrorMessage(error, MESSAGES.pemesanan.gagalMuat)
    } finally {
      isLoading.value = false
    }
  }

  // Ubah status pemesanan (konfirmasi / batal) oleh admin
  async function ubahStatus(id, payload) {
    isLoading.value = true
    errorMessage.value = ''
    successMessage.value = ''

    try {
      await updatePemesananAdminApi(id, payload)
      successMessage.value = MESSAGES.pemesanan.berhasilUbah
      await fetchPemesanan(pagination.value.current_page)
      return true
    } catch (error) {
      errorMessage.value = getApiErrorMessage(error, MESSAGES.pemesanan.gagalUbah)
      return false
    } finally {
      isLoading.value = false
    }
  }

  function resetFilter() {
    filters.value = filterAwal()
    fetchPemesanan(1)
  }

  return {
    pemesanans,
    pagination,
    filters,
    isLoading,
    errorMessage,
    successMessage,
    fetchPemesanan,
    ubahStatus,
    resetFilter,
  }
}
