import { reactive } from 'vue'
import { useBrand } from '../../../../Composables/Master/useBrand'

export function createBrandcrud() {
  // ── 1. Setup / Imports ──
  const { isLoading, errorMessage, tambahBrand } = useBrand()

  // ── 2. State ──
  const form = reactive({
    name: '',
  })

  // ── 3. Handler ──
  async function handleSubmit() {
    const fd = new FormData()
    fd.append('name', form.name)
    await tambahBrand(fd)
  }

  // ── 4. return ──
  return {
    isLoading,
    errorMessage,
    form,
    handleSubmit,
    tambahBrand,
  }
}