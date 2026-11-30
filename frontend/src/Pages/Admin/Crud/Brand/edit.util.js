import { reactive, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useBrand } from '../../../../Composables/Master/useBrand'

export function editBrandCrud() {
  const route = useRoute()
  const id = route.query.id
  // Pastikan nama 'ubahBrand' di bawah ini sama persis dengan yang di-return oleh useBrand()
  const { isLoading, errorMessage, fetchBrandById, ubahBrand } = useBrand()

  const form = reactive({
    name: '',
  })

  async function handleSubmit() {
    const fd = new FormData()
    fd.append('name', form.name)
    await ubahBrand(id, fd)
  }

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
