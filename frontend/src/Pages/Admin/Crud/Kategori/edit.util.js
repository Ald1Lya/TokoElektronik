import { reactive, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useKategori } from '../../../../Composables/Master/useKategori'

export function editKategoriCrud() {
  // ── 1. Setup / Imports ──
  const route = useRoute()
  const id = route.query.id
  const { isLoading, errorMessage, fetchKategoriById, ubahKategori } = useKategori()

  // ── 2. State ──
  const form = reactive({
    name: '',
    deskripsi: '',
  })

  // ── 3. Handler ──
  async function handleSubmit() {
    const fd = new FormData()
    fd.append('name', form.name)
    fd.append('deskripsi', form.deskripsi)
    await ubahKategori(id, fd)
  }

  // ── 4. onMounted & return ──
  onMounted(async () => {
    const data = await fetchKategoriById(id)
    if (data) {
      form.name = data.name ?? ''
      form.deskripsi = data.deskripsi ?? ''
    }
  })

  return {
    isLoading,
    errorMessage,
    form,
    handleSubmit,
    ubahKategori,
    handleSubmit,
  }
}