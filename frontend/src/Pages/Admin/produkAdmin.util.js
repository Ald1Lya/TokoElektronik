
import { ref, onMounted } from 'vue'
import { useProduk } from '../../Composables/Master/useProduk.js'
import { STORAGE_URL } from '../../Format/format.js'

export function useProdukAdminView(){
const {
  produks,
  pagination,
  search,
  isLoading,
  errorMessage,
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
    produks,
    pagination,
    search,
    isLoading,
    errorMessage,
    itemToDelete,
    fetchProduk,
    hapusProduk,
    bukaModalHapus,
    konfirmasiHapus,
}

}