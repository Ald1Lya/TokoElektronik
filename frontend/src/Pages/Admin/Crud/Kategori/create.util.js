import { reactive } from 'vue'
import { useKategori } from '../../../../Composables/Master/useKategori'

export function tambahKategoriCrud() {
  // ── 1. Setup / Imports ──
  const { isLoading, errorMessage, tambahKategori } = useKategori()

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
    await tambahKategori(fd)
  }

  // ── 4. return ──
  return {
    isLoading,
    errorMessage,
    form,
    handleSubmit,
    tambahKategori,
  }
}