import { reactive } from 'vue'
import { useBrand } from '../../../../Master/useBrand'



export function createBrandcrud(){
const { isLoading, errorMessage, tambahBrand } = useBrand()

const form = reactive({
  name: '',
})

return {
    createBrandcrud,
    isLoading,
    errorMessage,
    form,
    tambahBrand,
    reactive,
}

}