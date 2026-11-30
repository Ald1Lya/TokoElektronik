import { ref, onMounted } from 'vue'
import { useKategori } from '../../../Composables/Master/useKategori'


export function useKategoriAdminView(){
const {
  kategoris,
  isLoading,
  pagination,
  errorMessage,
  successMessage,
  fetchKategori,
  hapusKategori,
} = useKategori()

const itemToDelete = ref(null)
const isDeleting = ref(false)

onMounted(() => {
  fetchKategori?.()
})

function bukaModalHapus(item) {
  itemToDelete.value = item
}

async function konfirmasiHapus() {
  if (!itemToDelete.value || isDeleting.value) return
  isDeleting.value = true
  try {
    await hapusKategori(itemToDelete.value.id)
    itemToDelete.value = null
  } finally {
    isDeleting.value = false
  }
}

return{
    kategoris,
    isLoading,
    pagination,
    errorMessage,
    successMessage,
    fetchKategori,
    hapusKategori,
    bukaModalHapus,
    konfirmasiHapus,
    itemToDelete,
    isDeleting,
}

}