import { reactive, ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useProduk } from '../../../../Admin/useProduk'
import { useKategori } from '../../../../Admin/useKategori'
import { useBrand } from '../../../../Admin/useBrand'




export function editProdukCrud(){
const route = useRoute()
const { isLoading, errorMessage, fetchProdukById, editProduk } = useProduk()
const { kategoris, fetchKategori } = useKategori()
const { brands, fetchBrand } = useBrand()

const produkId = route.query.id
const currentSku = ref('')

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

onMounted(async () => {
  await Promise.all([fetchKategori(), fetchBrand()])

  if (!produkId) return
  const data = await fetchProdukById(produkId)
  if (!data) return

  currentSku.value = data.sku ?? '-'
  form.name = data.name ?? ''
  
  // Ambil dari kategori_id atau objek relasi kategori.id, lalu paksa ke Number
  const rawKatId = data.kategori_id ?? data.kategori?.id
  form.kategori_id = rawKatId ? Number(rawKatId) : ''

  // Ambil dari brand_id atau objek relasi brand.id, lalu paksa ke Number
  const rawBrandId = data.brand_id ?? data.brand?.id
  form.brand_id = rawBrandId ? Number(rawBrandId) : ''

  // JAGA-JAGA: Jika brand milik produk ini ternyata tidak ada di halaman 1 pagination,
  // sisipkan manual ke daftar brands supaya tetap tampil di dropdown!
  if (form.brand_id && !brands.value.some(b => b.id === form.brand_id) && data.brand) {
    brands.value.unshift(data.brand)
  }

  form.harga = data.harga ?? ''
  form.stok = data.stok ?? ''
  form.batas_stok = data.batas_stok ?? ''
  form.grade = data.grade ?? ''
  form.deskripsi = data.deskripsi ?? ''
  form.status = data.status ?? 'aktif'
})

return{
    isLoading,
    errorMessage,
    editProduk,
    kategoris,
    brands,
    onFileChange,
    form,

}

}