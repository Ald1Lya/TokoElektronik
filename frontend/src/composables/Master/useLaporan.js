import { ref } from 'vue'
import { getLaporanApi } from '../../Api/laporan.api.js'
import { getApiErrorMessage, MESSAGES, createMessageRef } from '../../Format/format.js'

const filterAwal = () => ({
  dari: '',
  sampai: '',
})

export function useLaporan() {
  const laporans = ref([])
  const summary = ref({
    total_omzet: 0,
    total_pesanan: 0,
    total_hari: 0,
    rata_omzet: 0,
  })
  const pagination = ref({
    current_page: 1,
    last_page: 1,
    total: 0,
    from: 1,
  })
  const filters = ref(filterAwal())
  const isLoading = ref(false)
  const errorMessage = createMessageRef('error')

  // Ambil rekap laporan (pagination + filter tanggal)
  async function fetchLaporan(page = 1) {
    isLoading.value = true
    errorMessage.value = ''

    try {
      const params = { page }
      Object.entries(filters.value).forEach(([key, value]) => {
        if (value) params[key] = value
      })

      const response = await getLaporanApi(params)
      const payload = response.data
      const paginator = payload.data

      laporans.value = paginator.data
      pagination.value = {
        current_page: paginator.current_page,
        last_page: paginator.last_page,
        total: paginator.total,
        from: paginator.from || 1,
      }
      summary.value = payload.summary ?? summary.value
    } catch (error) {
      errorMessage.value = getApiErrorMessage(error, MESSAGES.laporan.gagalMuat)
    } finally {
      isLoading.value = false
    }
  }

  function resetFilter() {
    filters.value = filterAwal()
    fetchLaporan(1)
  }

  return {
    laporans,
    summary,
    pagination,
    filters,
    isLoading,
    errorMessage,
    fetchLaporan,
    resetFilter,
  }
}
