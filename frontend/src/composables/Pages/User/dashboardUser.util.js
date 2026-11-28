import { ref, computed, onMounted, onUnmounted, nextTick } from 'vue'
import { getPublicBerandaApi } from '../../../Api/beranda.api.js'
import { getPublicProdukApi } from '../../../Api/produk.api.js'
import { getPublicBrandApi } from '../../../Api/brand.api.js'
import { STORAGE_URL, formatRupiah } from '../../../Format/format.js'

export function useDashboardUserView() {
  const data = ref(null)
  const loading = ref(true)
  const produkList = ref([])
  const brandList = ref([])

  // Bagi brand menjadi 2 baris (Atas normal, Bawah dibalik)
  const brandRow1 = computed(() => brandList.value)
  const brandRow2 = computed(() => [...brandList.value].reverse())

  // 1. Ambil array gambar banner dari input admin (data.gambar)
  const slides = computed(() => {
    if (!data.value?.gambar) return []

    const rawGambar = Array.isArray(data.value.gambar)
      ? data.value.gambar
      : JSON.parse(data.value.gambar || '[]')

    return rawGambar.map((path, index) => ({
      src: STORAGE_URL + path,
      alt: `Banner ${index + 1}`,
    }))
  })

  // 2. Rapikan sistemgrading1-3 dari admin menjadi array untuk v-for
  const gradingList = computed(() =>
    [
      data.value?.sistemgrading1,
      data.value?.sistemgrading2,
      data.value?.sistemgrading3,
    ].filter(Boolean)
  )

  // 3. Rapikan testimoni1-3 dari admin menjadi array untuk v-for
  const testimoniList = computed(() =>
    [
      data.value?.testimoni1,
      data.value?.testimoni2,
      data.value?.testimoni3,
    ].filter(Boolean)
  )

  // Logika Slider Kartu Bertumpuk
  const activeIndex = ref(0)
  let timer = null

  const nextSlide = () => {
    if (slides.value.length <= 1) return
    activeIndex.value = (activeIndex.value + 1) % slides.value.length
  }

  const getCardClass = (index) => {
    const total = slides.value.length
    if (total === 1) {
      return 'z-30 translate-x-0 scale-100 rotate-0 opacity-100 shadow-2xl'
    }

    const diff = (index - activeIndex.value + total) % total

    if (diff === 0) {
      return 'z-30 translate-x-0 scale-100 rotate-0 opacity-100 shadow-2xl'
    }
    if (diff === 1) {
      return 'z-20 translate-x-28 sm:translate-x-48 md:translate-x-72 lg:translate-x-96 scale-90 rotate-6 opacity-75 hover:opacity-95 shadow-lg'
    }
    return 'z-20 -translate-x-28 sm:-translate-x-48 md:-translate-x-72 lg:-translate-x-96 scale-90 -rotate-6 opacity-75 hover:opacity-95 shadow-lg'
  }

  const stopAutoSlide = () => {
    if (timer) clearInterval(timer)
  }

  const startAutoSlide = () => {
    stopAutoSlide()
    if (slides.value.length > 1) {
      timer = setInterval(nextSlide, 2500)
    }
  }

  onMounted(async () => {
    try {
      const [resBeranda, resProduk, resBrand] = await Promise.all([
        getPublicBerandaApi(),
        getPublicProdukApi(),
        getPublicBrandApi(),
      ])

      data.value = resBeranda.data.data

      const rawProduk = resProduk.data.data
      const list = Array.isArray(rawProduk) ? rawProduk : (rawProduk?.data || [])
      produkList.value = list.slice(0, 4)

      const rawBrand = resBrand.data.data
      brandList.value = Array.isArray(rawBrand) ? rawBrand : (rawBrand?.data || [])

      startAutoSlide()
    } catch (err) {
      console.error('Gagal ambil beranda / produk:', err)
    } finally {
      loading.value = false
      await nextTick()
      window.AOS?.refreshHard()
    }
  })

  onUnmounted(() => {
    stopAutoSlide()
  })

  return {
    storageUrl: STORAGE_URL, // Tetap pakai nama 'storageUrl' biar template HTML kamu gak usah diubah!
    formatRupiah,
    data,
    loading,
    produkList,
    brandList,
    brandRow1,
    brandRow2,
    slides,
    gradingList,
    testimoniList,
    activeIndex,
    nextSlide,
    getCardClass,
    startAutoSlide,
    stopAutoSlide,
  }
}