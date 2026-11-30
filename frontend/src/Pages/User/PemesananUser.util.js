import { ref, onMounted } from 'vue'
import { usePesananUser } from '../../Composables/Master/usePesananUser.js'
import { STORAGE_URL, formatRupiah } from '../../Format/format.js'

export function usePemesananUserView(){
const {
  pemesanans,
  pagination,
  search,
  isLoading,
  errorMessage,
  fetchPemesanan,
  hapusPemesanan,
} = usePesananUser()

const itemToDelete = ref(null)

onMounted(() => {
  fetchPemesanan()
})

function bukaModalHapus(item) {
  itemToDelete.value = item
}

async function konfirmasiHapus() {
  if (!itemToDelete.value) return
  await hapusPemesanan(itemToDelete.value.id)
  itemToDelete.value = null
}

function onSearch() {
  fetchPemesanan(1)
}

return{
    storageUrl: STORAGE_URL,
    formatRupiah,
    pemesanans,
    pagination,
    search,
    isLoading,
    errorMessage,
    itemToDelete,
    fetchPemesanan,
    hapusPemesanan,
    bukaModalHapus,
    konfirmasiHapus,
    onSearch,
}

}
