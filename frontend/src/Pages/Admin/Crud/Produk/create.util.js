import { reactive, onMounted } from 'vue'
import { useProduk } from '../../../../Composables/Master/useProduk'
import { useKategori } from '../../../../Composables/Master/useKategori'
import { useBrand } from '../../../../Composables/Master/useBrand'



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
    // 3. Perhatikan: pakai 'files' (ada huruf s), bukan 'file'
    const file = e.target.files?.[0] || null

    form.gambar = file

    if (file) {
      // 4. Ubah file lokal menjadi URL sementara agar bisa dibaca tag <img>
      preview.value = URL.createObjectURL(file)
    } else {
      preview.value = null
    }
  }


return{
    isLoading,
    errorMessage,
    tambahProduk,
    kategoris,
    fetchKategori,
    brands,
    fetchBrand,
    onFileChange,
    form,
}

}