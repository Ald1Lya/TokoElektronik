import { reactive } from 'vue'
import { useKategori } from '../../../../Admin/useKategori'


export function tambahKategoriCrud (){
const { isLoading, errorMessage, tambahKategori } = useKategori()

const form = reactive({
  name: '',
  deskripsi: '',
})

return {
    isLoading,
    errorMessage,
    tambahKategori,
    form
}

}