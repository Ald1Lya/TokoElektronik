import { reactive, ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useProduk } from '../../../../Composables/Master/useProduk'
import { useKategori } from '../../../../Composables/Master/useKategori'
import { useBrand } from '../../../../Composables/Master/useBrand'
import { STORAGE_URL } from '../../../../Format/format' // 1. Import STORAGE_URL di sini

export function editProdukCrud() {
  const route = useRoute()
  const { isLoading, errorMessage, fetchProdukById, editProduk } = useProduk()
  const { kategoris, fetchKategori } = useKategori()
  const { brands, fetchBrand } = useBrand()

  const produkId = route.query.id
  const currentSku = ref('')
  const preview = ref(null)   // 2. Deklarasikan ref preview
  const oldImage = ref(null)  // Simpan URL gambar lama buat cadangan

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
    const file = e.target.files?.[0] || null
    form.gambar = file

    if (file) {
      // Kalau pilih file baru, timpa preview dengan gambar lokal
      preview.value = URL.createObjectURL(file)
    } else {
      // Kalau batal pilih file, balikin ke gambar lama dari server
      preview.value = oldImage.value
    }
  }

  onMounted(async () => {
    await Promise.all([fetchKategori(), fetchBrand()])

    if (!produkId) return
    const data = await fetchProdukById(produkId)
    if (!data) return

    currentSku.value = data.sku ?? '-'
    form.name = data.name ?? ''

    // 3. Tampilkan gambar lama dari server saat data berhasil di-fetch
    if (data.gambar) {
      // Cek apakah STORAGE_URL sudah punya '/' di akhir atau belum
      const baseUrl = STORAGE_URL.endsWith('/') ? STORAGE_URL : `${STORAGE_URL}/`
      const fullUrl = `${baseUrl}${data.gambar}`
      
      oldImage.value = fullUrl
      preview.value = fullUrl
    }

    const rawKatId = data.kategori_id ?? data.kategori?.id
    form.kategori_id = rawKatId ? Number(rawKatId) : ''

    const rawBrandId = data.brand_id ?? data.brand?.id
    form.brand_id = rawBrandId ? Number(rawBrandId) : ''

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

  return {
    produkId,
    isLoading,
    errorMessage,
    editProduk,
    kategoris,
    brands,
    onFileChange,
    form,
    preview,    // 4. Wajib di-return biar kebaca di template .vue
    currentSku, // Sekalian di-return biar bisa dipakai kalau perlu
  }
}