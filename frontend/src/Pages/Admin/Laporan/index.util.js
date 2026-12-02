import { onMounted } from 'vue'
import { useLaporan } from '../../../Composables/Master/useLaporan.js'
import { formatRupiah, formatTanggal } from '../../../Format/format.js'

export function useLaporanAdminView() {
  const {
    laporans,
    summary,
    pagination,
    filters,
    isLoading,
    errorMessage,
    fetchLaporan,
    resetFilter,
  } = useLaporan()

  onMounted(() => {
    fetchLaporan()
  })

  function terapkanFilter() {
    fetchLaporan(1)
  }

  return {
    formatRupiah,
    formatTanggal,
    laporans,
    summary,
    pagination,
    filters,
    isLoading,
    errorMessage,
    fetchLaporan,
    resetFilter,
    terapkanFilter,
  }
}
