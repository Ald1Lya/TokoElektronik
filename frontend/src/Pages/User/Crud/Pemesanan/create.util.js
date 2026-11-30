import { reactive } from 'vue'
import { useRoute } from 'vue-router'
import { usePesananUser } from '../../../../Composables/Master/usePesananUser'
import { formatRupiah } from '../../../../Format/format.js'

export function createPemesananCrud(){
const { isLoading, errorMessage, tambahPemesanan } = usePesananUser()
const route = useRoute()

const form = reactive({
  produk_id: route.query.produk_id || '',
  opsi: '',
  nohp: '',
  gambar1: null,
  gambar2: null,
  gambar3: null,
})

const produk = reactive({
  name: route.query.nama || 'Produk',
  harga: route.query.harga || 0,
})

function onFileChange(field, e) {
  form[field] = e.target.files?.[0] || null
}

return{
    isLoading,
    errorMessage,
    tambahPemesanan,
    form,
    produk,
    formatRupiah,
    onFileChange,
}

}
