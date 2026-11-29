import { reactive, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useBrand } from '../../../../Master/useBrand'


export function editBrandCrud(){
const route = useRoute()
const id = route.query.id // Menangkap ?id=... dari RouterLink

const { isLoading, errorMessage, fetchBrandById, ubahBrand } = useBrand()

const form = reactive({
  name: '',


})
onMounted(async () => {
  const data = await fetchBrandById(id)
  if (data) {
    form.name = data.name
    form.brand = data.brand ||''
  }
})


return{
    editBrandCrud,
    useRoute,
    isLoading,
    errorMessage,
    fetchBrandById,
    ubahBrand,
    reactive,
    form,
    route,
    id,

}

}
