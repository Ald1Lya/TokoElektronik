<script setup>
import { useDashboardUserView } from '../../Pages/User/dashboardUser.util';

const {
  storageUrl,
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
  getCardClass,
  startAutoSlide,
  stopAutoSlide,
} = useDashboardUserView()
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
          class="w-full h-full object-cover opacity-100"
          alt="Hero Background"
        />
        <div class="absolute inset-0 bg-gradient-to-b from-white/50 via-blue-100/40 to-white"></div>
      </div>

      <!-- Layer 2: Judul & Paragraf Banner dari Admin -->
      <div class="px-6 relative max-w-4xl mx-auto">
        <h1 data-aos="fade-up" class="text-3xl md:text-5xl font-bold leading-tight text-gray-900">
          {{ data?.bannerjudul }}
        </h1>
        <h2 data-aos="fade-up" data-aos-delay="120" class="text-4xl font-medium leading-tight text-blue-700">
          {{ data?.bannerparagraf }}
        </h2>
      </div>

      <!-- Layer 2: Stacked Cards Slider (Maks 3 Foto dari Admin) -->
      <template v-if="slides.length > 0">
        <div
          data-aos="zoom-in-up"
          data-aos-delay="200"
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

<!-- ===== UNIT TERBARU (Mentok 4 Data Terbaru) ===== -->
<section id="katalog" class="max-w-7xl mx-auto px-6 mt-12">
  <div data-aos="fade-up" class="flex items-center justify-between mb-6">
    <h2 class="text-2xl font-bold">Unit Terbaru</h2>
    <!-- Tombol menuju halaman katalog penuh yang nanti kamu buat -->
    <router-link
          :to="{ name: 'user.katalog' }"
      class="text-sm font-semibold text-blue-600 hover:text-blue-700 hover:underline"
    >
      Lihat Semua Unit &rarr;
    </router-link>
  </div>

  <!-- Loading State -->
  <div v-if="loading" class="grid grid-cols-2 md:grid-cols-4 gap-5">
    <div
      v-for="n in 4"
      :key="n"
      class="h-64 rounded-xl bg-gray-100 animate-pulse"
    ></div>
  </div>

  <!-- Jika Belum Ada Produk -->
  <div
    v-else-if="produkList.length === 0"
    class="text-center py-12 rounded-2xl border border-dashed border-gray-200 text-gray-500 text-sm"
  >
    Belum ada unit tersedia saat ini.
  </div>

  <!-- Grid Mentok 4 Produk Terbaru -->
  <div v-else class="grid grid-cols-2 md:grid-cols-4 gap-5">
    <div
      v-for="(item, index) in produkList"
      :key="item.id"
      data-aos="fade-up"
      :data-aos-delay="index * 80"
      class="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden border border-gray-100 flex flex-col"
    >
      <!-- Foto Produk -->
      <div class="overflow-hidden aspect-square bg-gray-100">
        <img
          :src="item.gambar ? storageUrl + item.gambar : 'https://placehold.co/400x400?text=No+Image'"
          class="w-full h-full object-cover hover:scale-105 transition duration-300"
          :alt="item.nama"
        />
      </div>

      <!-- Detail Produk -->
      <div class="p-3.5 flex-1 flex flex-col justify-between">
        <div>
          <p class="text-[11px] text-gray-400">
            {{ item.brand?.name }} • {{ item.kategori?.name }}
          </p>
          <p class="text-sm font-semibold text-gray-900 truncate mt-0.5">
            {{ item.nama }}
          </p>
          <p class="text-blue-600 font-bold text-sm mt-1">
            {{ formatRupiah(item.harga) }}
          </p>
        </div>

        <div class="mt-3 flex items-center justify-between">
          <span
            v-if="item.grade"
            class="inline-block text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded font-semibold"
          >
            Grade {{ item.grade }}
          </span>
          <span class="text-[11px] text-gray-400">
            Stok: {{ item.stok }}
          </span>
        </div>
      </div>
    </div>
  </div>
</section>


    <!-- ===== GRADING (Dari input sistemgrading1, 2, 3 Admin) ===== -->
    <section v-if="gradingList.length" id="grading" class="max-w-5xl mx-auto px-6 mt-20">
      <h2 data-aos="fade-up" class="text-2xl font-bold text-center mb-8">Sistem Grading</h2>
      <div class="grid md:grid-cols-3 gap-5">
        <div
          v-for="(item, index) in gradingList"
          :key="index"
          data-aos="fade-up"
          :data-aos-delay="index * 100"
          class="p-6 rounded-2xl border border-gray-100 hover:border-blue-300 transition text-center"
        >
          <span class="inline-block text-xs font-semibold bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
            Grade 
          </span>
          <p class="text-sm text-gray-600 mt-3">{{ item }}</p>
        </div>
      </div>
    </section>

    <!-- ===== Tentang Kami (Dari input testimoni1, 2, 3 Admin) ===== -->
    <section v-if="testimoniList.length" id="tentang" class="max-w-5xl mx-auto px-6 mt-20 mb-20">
      <h2 data-aos="fade-up" class="text-2xl font-bold text-center mb-8">Tentang Kami</h2>
      <div class="grid md:grid-cols-3 gap-5">
        <div
          v-for="(item, index) in testimoniList"
          :key="index"
          data-aos="fade-up"
          :data-aos-delay="index * 100"
          class="p-5 rounded-2xl bg-gray-50 hover:bg-blue-50 transition"
        >
          <p class="text-sm text-gray-600 italic">"{{ item }}"</p>
        </div>
      </div>
    </section>


<!-- ===== SECTION BRAND (Modern Pill Marquee) ===== -->
<section v-if="brandList.length > 0" class="max-w-7xl mx-auto px-6 mt-14">
  <div class="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-2">
    <h2 class="text-2xl font-bold text-gray-900">Brand Tersedia</h2>
  </div>

  <!-- Container Marquee dengan Fade Transparan Asli (mask-fade) -->
  <div class="relative overflow-hidden py-3 space-y-4 mask-fade">
    <!-- BARIS ATAS -->
    <div class="flex w-max animate-marquee-left hover:[animation-play-state:paused]">
      <div
        v-for="loop in 4"
        :key="'row1-' + loop"
        class="flex items-center gap-4 pr-4"
      >
        <div
          v-for="brand in brandRow1"
          :key="brand.id + '-' + loop"
          class="group flex items-center gap-3 px-6 py-3.5 rounded-2xl bg-white border border-gray-200/80 shadow-sm hover:border-blue-500 hover:shadow-md transition-all duration-300 cursor-default"
        >
          <span class="w-2.5 h-2.5 rounded-full bg-gray-900 group-hover:bg-blue-600 transition-colors"></span>
          <span class="text-base md:text-lg font-extrabold uppercase tracking-wider text-gray-800 group-hover:text-blue-600 transition-colors whitespace-nowrap">
            {{ brand.name }}
          </span>
        </div>
      </div>
    </div>

    <!-- BARIS BAWAH -->
    <div
      v-if="brandList.length >= 2"
      class="flex w-max animate-marquee-right hover:[animation-play-state:paused]"
    >
      <div
        v-for="loop in 4"
        :key="'row2-' + loop"
        class="flex items-center gap-4 pr-4"
      >
        <div
          v-for="brand in brandRow2"
          :key="brand.id + '-' + loop"
          class="group flex items-center gap-3 px-6 py-3.5 rounded-2xl bg-slate-900 border border-slate-800 shadow-sm hover:bg-blue-600 hover:border-blue-600 hover:shadow-md transition-all duration-300 cursor-default"
        >
          <span class="w-2.5 h-2.5 rounded-full bg-blue-400 group-hover:bg-white transition-colors"></span>
          <span class="text-base md:text-lg font-extrabold uppercase tracking-wider text-white whitespace-nowrap">
            {{ brand.name }}
          </span>
        </div>
      </div>
    </div>
  </div>
</section>

  </div>
</template>


<style scoped>
/* Fade tepi kiri & kanan transparan asli tanpa lapisan kotak putih */
.mask-fade {
  -webkit-mask-image: linear-gradient(
    to right,
    transparent 0%,
    black 8%,
    black 92%,
    transparent 100%
  );
  mask-image: linear-gradient(
    to right,
    transparent 0%,
    black 8%,
    black 92%,
    transparent 100%
  );
}

@keyframes marqueeLeft {
  0% {
    transform: translate3d(0%, 0, 0);
  }
  100% {
    transform: translate3d(-25%, 0, 0);
  }
}

@keyframes marqueeRight {
  0% {
    transform: translate3d(-25%, 0, 0);
  }
  100% {
    transform: translate3d(0%, 0, 0);
  }
}

.animate-marquee-left {
  animation: marqueeLeft 16s linear infinite;
  will-change: transform;
}

.animate-marquee-right {
  animation: marqueeRight 16s linear infinite;
  will-change: transform;
}
</style>