import { reactive } from 'vue'
import { useKategori } from '../../../../Master/useKategori'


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