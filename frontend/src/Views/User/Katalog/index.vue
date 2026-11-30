<script setup>
import { useDashboardKatalogView } from '../../../Pages/User/Katalog/index.util';
import { useAuth } from '../../../Composables/Auth/useAuth';

const { isLoggedIn } = useAuth()

const {
  formatGambar,
  formatRupiah,
  loading,
  produkList,
  search,
  currentPage,
  lastPage,
  fetchKatalog,
  onSearch,
} = useDashboardKatalogView()
</script>

<template>
  <section class="max-w-7xl mx-auto px-6 pt-28 pb-16">
    <!-- Header & Search Bar -->
    <div data-aos="zoom-in" class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
      <div>
        <h1 class="text-2xl md:text-3xl font-bold text-gray-900">Semua Unit Tersedia</h1>
        <p class="text-sm text-gray-500 mt-1">Pilih unit laptop, HP, atau kamera bekas berkualitas.</p>
      </div>

      <form @submit.prevent="onSearch" class="flex gap-2 w-full sm:w-80">
        <input
          v-model="search"
          type="text"
          placeholder="Cari nama produk..."
          class="w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
        />
        <button
          type="submit"
          class="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Cari
        </button>
      </form>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="grid grid-cols-2 md:grid-cols-4 gap-5">
      <div v-for="n in 4" :key="n" class="h-64 rounded-xl bg-gray-100 animate-pulse"></div>
    </div>

    <!-- Kosong -->
    <div
      v-else-if="produkList.length === 0"
      class="text-center py-16 rounded-2xl border border-dashed border-gray-200 text-gray-500 text-sm"
    >
      Unit tidak ditemukan.
    </div>

    <!-- Grid Produk -->
    <div v-else class="grid grid-cols-2 md:grid-cols-4 gap-5">
      <div
        v-for="(item, index) in produkList"
        :key="item.id"
        data-aos="fade-up"
        :data-aos-delay="(index % 4) * 80"
        class="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden border border-gray-100 flex flex-col"
      >
        <div class="overflow-hidden aspect-square bg-gray-100">
          <img
            :src="formatGambar(item.gambar)"
            class="w-full h-full object-cover hover:scale-105 transition duration-300"
            :alt="item.name"
          />
        </div>

        <div class="p-3.5 flex-1 flex flex-col justify-between">
          <div>
            <p class="text-[11px] text-gray-400">
              {{ item.brand?.name }} • {{ item.kategori?.name }}
            </p>
            <p class="text-sm font-semibold text-gray-900 truncate mt-0.5">
              {{ item.name }}
            </p>
            <p class="text-blue-600 font-bold text-sm mt-1">
              {{ formatRupiah(item.harga) }}
            </p>
          </div>
          <span class="text-[14px] text-slate-600 break-words whitespace-normal">
            Deskripsi: {{ item.deskripsi }}
          </span>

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

          <div class="mt-3">
            <RouterLink
              v-if="isLoggedIn"
              :to="{
                name: 'user.create.pemesanan',
                query: { produk_id: item.id, nama: item.name, harga: item.harga },
              }"
              class="block rounded-lg bg-blue-600 px-4 py-2 text-center text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Pesan
            </RouterLink>
            <RouterLink
              v-else
              :to="{ name: 'auth.login' }"
              class="block rounded-lg border border-blue-600 px-4 py-2 text-center text-sm font-semibold text-blue-600 transition hover:bg-blue-50"
            >
              Login untuk Pesan
            </RouterLink>
          </div>
        </div>
      </div>
    </div>

    <!-- Pagination -->
    <div v-if="lastPage > 1" class="mt-10 flex justify-center items-center gap-3">
      <button
        type="button"
        :disabled="currentPage <= 1"
        @click="fetchKatalog(currentPage - 1)"
        class="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium disabled:opacity-40 hover:bg-gray-50"
      >
        &larr; Sebelumnya
      </button>
      <span class="text-sm text-gray-600">
        Halaman {{ currentPage }} dari {{ lastPage }}
      </span>
      <button
        type="button"
        :disabled="currentPage >= lastPage"
        @click="fetchKatalog(currentPage + 1)"
        class="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium disabled:opacity-40 hover:bg-gray-50"
      >
        Berikutnya &rarr;
      </button>
    </div>
  </section>
</template>