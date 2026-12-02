import { ref, onMounted } from 'vue'
import { usePemesananAdmin } from '../../../Composables/Master/usePemesananAdmin.js'
import { formatGambar, formatRupiah, formatTanggal } from '../../../Format/format.js'

export function usePemesananAdminView() {
  const {
    pemesanans,
    pagination,
    filters,
    isLoading,
    errorMessage,
    successMessage,
    fetchPemesanan,
    ubahStatus,
    resetFilter,
  } = usePemesananAdmin()

  const itemAksi = ref(null)
  const noAdmin = ref('')

  onMounted(() => {
    fetchPemesanan()
  })

  function terapkanFilter() {
    fetchPemesanan(1)
  }

  function bukaKonfirmasi(item) {
    itemAksi.value = { item, status: 'konfirmasi' }
    noAdmin.value = item.no_admin || ''
  }

  function bukaBatal(item) {
    itemAksi.value = { item, status: 'batal' }
    noAdmin.value = ''
  }

  function tutupAksi() {
    itemAksi.value = null
    noAdmin.value = ''
  }

  async function simpanAksi() {
    if (!itemAksi.value) return

    const { item, status } = itemAksi.value
    const payload = { status }

    if (status === 'konfirmasi') {
      payload.no_admin = noAdmin.value.trim()
    }

    const berhasil = await ubahStatus(item.id, payload)
    if (berhasil) tutupAksi()
  }

  function statusClass(status) {
    if (status === 'konfirmasi') {
      return 'bg-emerald-50 text-emerald-700 border-emerald-200'
    }
    if (status === 'batal') {
      return 'bg-red-50 text-red-700 border-red-200'
    }
    return 'bg-amber-50 text-amber-700 border-amber-200'
  }

  return {
    formatGambar,
    formatRupiah,
    formatTanggal,
    pemesanans,
    pagination,
    filters,
    isLoading,
    errorMessage,
    successMessage,
    itemAksi,
    noAdmin,
    fetchPemesanan,
    terapkanFilter,
    bukaKonfirmasi,
    bukaBatal,
    tutupAksi,
    simpanAksi,
    statusClass,
    resetFilter,
  }
}
