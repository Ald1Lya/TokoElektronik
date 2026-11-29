import { reactive, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useKategori } from '../../../../Master/useKategori'


export function editKategoriCrud(){
const route = useRoute()
const id = route.query.id // Menangkap ?id=... dari RouterLink

const { isLoading, errorMessage, fetchKategoriById, ubahKategori } = useKategori()

const form = reactive({
  name: '',
  deskripsi: '',

})
onMounted(async () => {
  const data = await fetchKategoriById(id)
  if (data) {
    form.name = data.name
    form.deskripsi = data.deskripsi || ''
  }
})

return {
    useRoute,
    id,
    isLoading,
    errorMessage,
    fetchKategoriById,
    ubahKategori,
    form,
}

}