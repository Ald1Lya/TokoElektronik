import { reactive, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useBrand } from '../../../../Composables/Master/useBrand'

export function editBrandCrud() {
  // ── 1. Setup / Imports ──
  const route = useRoute()
  const id = route.query.id
  const { isLoading, errorMessage, fetchBrandById, ubahBrand } = useBrand()

  // ── 2. State ──
  const form = reactive({
    name: '',
  })

  // ── 3. Handler ──
  async function handleSubmit() {
    const fd = new FormData()
    fd.append('name', form.name)
    await ubahBrand(id, fd)
  }

  // ── 4. onMounted & return ──
  onMounted(async () => {
    const data = await fetchBrandById(id)
    if (data) {
      form.name = data.name ?? ''
    }
  })

  return {
    isLoading,
    errorMessage,
    form,
    handleSubmit,
  }
}
