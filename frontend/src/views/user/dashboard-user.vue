<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { getPublicBerandaApi } from '../../api/beranda.api'

const data = ref(null)
const loading = ref(true)
const storageUrl = 'http://127.0.0.1:8000/storage/'

// 1. Ambil array gambar banner dari input admin (data.gambar)
const slides = computed(() => {
  if (!data.value?.gambar) return []

  const rawGambar = Array.isArray(data.value.gambar)
    ? data.value.gambar
    : JSON.parse(data.value.gambar || '[]')

  return rawGambar.map((path, index) => ({
    src: storageUrl + path,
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

const startAutoSlide = () => {
  stopAutoSlide()
  if (slides.value.length > 1) {
    timer = setInterval(nextSlide, 2500)
  }
}

const stopAutoSlide = () => {
  if (timer) clearInterval(timer)
}

onMounted(async () => {
  try {
    const res = await getPublicBerandaApi()
    data.value = res.data.data
    startAutoSlide()
  } catch (err) {
    console.error('Gagal ambil beranda:', err)
  } finally {
    loading.value = false
  }
})

onUnmounted(() => {
  stopAutoSlide()
})
</script>

<template>
  <div>
    <!-- ===== HERO BANNER ===== -->
    <section class="relative pt-28 pb-14 text-center overflow-hidden bg-slate-50">
      <!-- Layer 1: Background Image dari Admin -->
      <div class="absolute inset-0 z-0 pointer-events-none select-none">
        <img
          v-if="data?.background"
          :src="storageUrl + data.background"
          class="w-full h-full object-cover opacity-35"
          alt="Hero Background"
        />
        <div class="absolute inset-0 bg-gradient-to-b from-white/50 via-blue-100/40 to-white"></div>
      </div>

      <!-- Layer 2: Judul & Paragraf Banner dari Admin -->
      <div class="px-6 relative z-10 max-w-4xl mx-auto">
        <h1 class="text-3xl md:text-5xl font-bold leading-tight text-gray-900">
          {{ data?.bannerjudul }}
        </h1>
        <p class="mt-3 text-gray-700 font-medium">
          {{ data?.bannerparagraf }}
        </p>
      </div>

      <!-- Layer 2: Stacked Cards Slider (Maks 3 Foto dari Admin) -->
      <template v-if="slides.length > 0">
        <div
          class="relative z-10 w-full mt-10 h-64 sm:h-72 md:h-80 lg:h-[360px] flex items-center justify-center"
          @mouseenter="stopAutoSlide"
          @mouseleave="startAutoSlide"
        >
          <div
            v-for="(item, index) in slides"
            :key="index"
            @click="activeIndex = index"
            :class="getCardClass(index)"
            class="absolute w-72 sm:w-96 md:w-[520px] lg:w-[620px] h-56 sm:h-64 md:h-72 lg:h-80 rounded-2xl overflow-hidden cursor-pointer transition-all duration-700 ease-out border-4 border-white bg-gray-100 select-none"
          >
            <img :src="item.src" :alt="item.alt" class="w-full h-full object-cover" />
          </div>
        </div>

        <!-- Slider Indicators -->
        <div v-if="slides.length > 1" class="relative z-10 flex justify-center gap-2 mt-4">
          <button
            v-for="(_, index) in slides"
            :key="index"
            type="button"
            aria-label="Pilih slide"
            @click="activeIndex = index"
            class="h-2 rounded-full transition-all duration-300"
            :class="index === activeIndex ? 'w-7 bg-blue-600' : 'w-2 bg-gray-300 hover:bg-blue-400'"
          />
        </div>
      </template>
    </section>

    <!-- ===== UNIT TERBARU (Nanti ambil dari API Unit/Produk) ===== -->
    <section id="katalog" class="max-w-7xl mx-auto px-6 mt-12">
      <h2 class="text-2xl font-bold mb-6">Unit Terbaru</h2>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-5">
        <!-- Ganti dengan v-for dari API unit/produk kamu -->
      </div>
    </section>

    <!-- ===== GRADING (Dari input sistemgrading1, 2, 3 Admin) ===== -->
    <section v-if="gradingList.length" id="grading" class="max-w-5xl mx-auto px-6 mt-20">
      <h2 class="text-2xl font-bold text-center mb-8">Sistem Grading</h2>
      <div class="grid md:grid-cols-3 gap-5">
        <div
          v-for="(item, index) in gradingList"
          :key="index"
          class="p-6 rounded-2xl border border-gray-100 hover:border-blue-300 transition text-center"
        >
          <span class="inline-block text-xs font-semibold bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
            Grade {{ index + 1 }}
          </span>
          <p class="text-sm text-gray-600 mt-3">{{ item }}</p>
        </div>
      </div>
    </section>

    <!-- ===== TESTIMONI (Dari input testimoni1, 2, 3 Admin) ===== -->
    <section v-if="testimoniList.length" id="testimoni" class="max-w-5xl mx-auto px-6 mt-20 mb-20">
      <h2 class="text-2xl font-bold text-center mb-8">Testimoni</h2>
      <div class="grid md:grid-cols-3 gap-5">
        <div
          v-for="(item, index) in testimoniList"
          :key="index"
          class="p-5 rounded-2xl bg-gray-50 hover:bg-blue-50 transition"
        >
          <p class="text-sm text-gray-600 italic">"{{ item }}"</p>
        </div>
      </div>
    </section>
  </div>
</template>