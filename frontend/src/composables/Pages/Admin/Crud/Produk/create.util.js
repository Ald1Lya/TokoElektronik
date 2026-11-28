import { reactive, onMounted } from 'vue'
import { useProduk } from '../../../../Admin/useProduk'
import { useKategori } from '../../../../Admin/useKategori'
import { useBrand } from '../../../../Admin/useBrand'


export function createProdukCrud(){
const { isLoading, errorMessage, tambahProduk } = useProduk()
const { kategoris, fetchKategori } = useKategori()
const { brands, fetchBrand } = useBrand()

onMounted(() => {
  fetchKategori()
  fetchBrand()
})

const form = reactive({
  name: '',
  kategori_id: '',
  brand_id: '',
  harga: '',
  stok: '',
  batas_stok: '',
  grade: '',
  deskripsi: '',
  status: 'aktif',
  gambar: null,
})

function onFileChange(e) {
  form.gambar = e.target.files?.[0] || null
}


return{
    isLoading,
    errorMessage,
    tambahProduk,
    kategoris,
    fetchKategori,
    brands,
    fetchBrand,
    form,
}

}