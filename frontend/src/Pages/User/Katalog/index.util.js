import { ref, onMounted, nextTick } from 'vue'
import { getPublicProdukApi } from '../../../Api/produk.api.js'
import { STORAGE_URL, formatRupiah, formatGambar } from '../../../Format/format.js'

export function useDashboardKatalogView() {
  const loading = ref(true)
  const produkList = ref([])
  const search = ref('')
  const currentPage = ref(1)
  const lastPage = ref(1)

  const fetchKatalog = async (page = 1) => {
    loading.value = true
    try {
      const res = await getPublicProdukApi({
        page,
        search: search.value,
      })

      const paginator = res.data.data
      produkList.value = paginator.data || []
      currentPage.value = paginator.current_page || 1
      lastPage.value = paginator.last_page || 1
    } catch (err) {
      console.error('Gagal memuat katalog:', err)
    } finally {
      loading.value = false
      await nextTick()
      window.AOS?.refreshHard()
    }
  }

  const onSearch = () => {
    fetchKatalog(1)
  }

  onMounted(() => {
    fetchKatalog(1)
  })

  return {
    storageUrl: STORAGE_URL,
    formatGambar,
    formatRupiah,
    loading,
    produkList,
    search,
    currentPage,
    lastPage,
    fetchKatalog,
    onSearch,
  }
}