
import { ref, onMounted } from 'vue'
import { useProduk } from '../../../Composables/Master/useProduk.js'
import { STORAGE_URL, formatGambar, formatRupiah } from '../../../Format/format.js'

export function useProdukAdminView(){
const {
  produks,
  pagination,
  search,
  isLoading,
  errorMessage,
  successMessage,
  fetchProduk,
  hapusProduk,
} = useProduk()

const itemToDelete = ref(null)

onMounted(() => {
  fetchProduk()
})

function bukaModalHapus(item) {
  itemToDelete.value = item
}

async function konfirmasiHapus() {
  if (!itemToDelete.value) return
  await hapusProduk(itemToDelete.value.id)
  itemToDelete.value = null

}

return{
    storageUrl: STORAGE_URL,
    formatGambar,
    formatRupiah,
    produks,
    pagination,
    search,
    isLoading,
    errorMessage,
    successMessage,
    itemToDelete,
    fetchProduk,
    hapusProduk,
    bukaModalHapus,
    konfirmasiHapus,
}

}