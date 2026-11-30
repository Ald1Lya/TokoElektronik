import { ref, onMounted } from 'vue'
import { useBrand } from '../../../Composables/Master/useBrand'

export function useBrandAdminView() {
  const {
    brands,
    isLoading,
    pagination,
    errorMessage,
    successMessage,
    fetchBrand,
    hapusBrand,
  } = useBrand()

  const itemToDelete = ref(null)
  const isDeleting = ref(false)

  onMounted(() => {
    fetchBrand?.()
  })

  function bukaModalHapus(item) {
    itemToDelete.value = item
  }

  async function konfirmasiHapus() {
    if (!itemToDelete.value || isDeleting.value) return
    isDeleting.value = true
    try {
      await hapusBrand(itemToDelete.value.id)
      itemToDelete.value = null
    } finally {
      isDeleting.value = false
    }
  }

  return {
    brands,
    isLoading,
    pagination,
    errorMessage,
    successMessage,
    itemToDelete,
    isDeleting,
    fetchBrand,
    hapusBrand,
    bukaModalHapus,
    konfirmasiHapus,
  }
}