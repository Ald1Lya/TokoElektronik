import { ref, onMounted } from 'vue'
import { useBeranda } from '../../../Composables/Master/useBeranda.js'
import { STORAGE_URL, formatGambar } from '../../../Format/format.js'

export function useAdminBerandaView() {
  const {
    form,
    loading,
    errors,
    message,
    messageType,
    fetchBeranda,
    handleFileUpload,
    handleBackgroundUpload,
    submitBeranda,
  } = useBeranda()

  const previewNewImages = ref([])
  const previewNewBg = ref(null)

  const onFileChange = (event) => {
    handleFileUpload(event)
    previewNewImages.value = form.value.gambar.map((file) => URL.createObjectURL(file))
  }

  const onBackgroundChange = (event) => {
    handleBackgroundUpload(event)
    const file = form.value.background
    previewNewBg.value = file ? URL.createObjectURL(file) : null
  }

  const onSubmit = async () => {
    await submitBeranda()
    previewNewImages.value = []
    previewNewBg.value = null
  }

  onMounted(() => {
    fetchBeranda()
  })

  return {
    storageUrl: STORAGE_URL,
    formatGambar,
    form,
    loading,
    errors,
    message,
    messageType,
    previewNewImages,
    previewNewBg,
    onFileChange,
    onBackgroundChange,
    onSubmit,
  }
}