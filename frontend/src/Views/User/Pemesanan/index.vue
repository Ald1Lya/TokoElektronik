<script setup>
import { usePemesananUserView } from '../../../Pages/User/Pemesanan/index.util';

const {
  formatGambar,
  formatRupiah,
  successMessage,
  pemesanans,
  pagination,
  search,
  isLoading,
  errorMessage,
  itemToDelete,
  fetchPemesanan,
  bukaModalHapus,
  konfirmasiHapus,
  onSearch,
} = usePemesananUserView()
</script>

<template>
  <div>
    <section class="max-w-7xl mx-auto px-6 pt-28 pb-16">
      <!-- Header & Search Bar -->
      <div data-aos="fade-up" class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 class="text-2xl md:text-3xl font-bold text-gray-900">Pemesanan Saya</h1>
          <p class="text-sm text-gray-500 mt-1">Pantau status pemesanan unit pilihan Anda.</p>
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
            class="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Cari
          </button>
        </form>
      </div>

      <!-- Teks Error -->
      <div
        v-if="errorMessage"
        class="rounded-lg bg-red-50 p-4 text-sm text-red-600 mb-6"
      >
        {{ errorMessage }}
      </div>

      <!-- Teks Sukses -->
      <div
        v-if="successMessage"
        class="rounded-lg bg-green-50 p-4 text-sm text-green-600 mb-6"
      >
        {{ successMessage }}
      </div>

      <!-- TABEL PEMESANAN -->
      <section class="rounded-xl border border-slate-200 bg-white">
        <div class="flex flex-col gap-3 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 class="text-base font-semibold text-slate-800">Data Pemesanan</h3>
            <p class="text-sm text-slate-500">Total {{ pagination.total }} Pemesanan</p>
          </div>
        </div>

        <div class="overflow-x-auto">
          <table class="min-w-full text-left text-sm">
            <thead class="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-400">
              <tr>
                <th class="px-5 py-3 font-medium">No</th>
                <th class="px-5 py-3 font-medium">Produk</th>
                <th class="px-5 py-3 font-medium">Harga</th>
                <th class="px-5 py-3 font-medium">Opsi</th>
                <th class="px-5 py-3 font-medium">Status</th>
                <th class="px-5 py-3 font-medium">No. HP</th>
                <th class="px-5 py-3 font-medium">Gambar</th>
                <th class="px-5 py-3 font-medium text-right">Aksi</th>
              </tr>
            </thead>

            <tbody class="divide-y divide-slate-100">
              <tr v-if="isLoading">
                <td colspan="8" class="px-5 py-6 text-center text-slate-500">Memuat data...</td>
              </tr>

              <!-- Jika Kosong -->
              <tr v-else-if="pemesanans.length === 0">
                <td colspan="8" class="px-5 py-6 text-center text-slate-500">Belum ada pemesanan.</td>
              </tr>

              <!-- Looping Dari Laravel -->
              <tr v-else v-for="(item, index) in pemesanans" :key="item.id">
                <td class="px-5 py-3 text-slate-500">
                  {{ pagination.from + index }}
                </td>
                <td class="px-5 py-3 font-medium text-slate-800">
                  {{ item.produk?.name || '-' }}
                </td>
                <td class="px-5 py-3 font-medium text-slate-800">
                  {{ formatRupiah(item.produk?.harga) }}
                </td>
                <td class="px-5 py-3 text-slate-600">
                  {{ item.opsi === 'tukar_tambah' ? 'Tukar Tambah' : 'Beli Biasa' }}
                </td>
                <td class="px-5 py-3">
                  <span
                    v-if="item.status === 'pending'"
                    class="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-600"
                  >
                    Pending
                  </span>
                  <span
                    v-else-if="item.status === 'konfirmasi'"
                    class="rounded-full bg-green-50 px-2.5 py-1 text-xs font-medium text-green-600"
                  >
                    Konfirmasi
                  </span>
                  <span
                    v-else
                    class="rounded-full bg-red-50 px-2.5 py-1 text-xs font-medium text-red-600"
                  >
                    Batal
                  </span>
                </td>
                <td class="px-5 py-3 text-slate-600">
                  {{ item.nohp || '-' }}
                </td>
                <td class="px-5 py-3">
                  <div class="flex gap-2">
                    <template
                      v-for="(gambar, gambarIndex) in [item.gambar1, item.gambar2, item.gambar3]"
                      :key="gambarIndex"
                    >
                      <img
                        v-if="gambar"
                        :src="formatGambar(gambar)"
                        :alt="`Gambar ${gambarIndex + 1}`"
                        class="h-12 w-12 rounded-lg border border-slate-200 object-cover"
                      />
                    </template>
                    <span
                      v-if="!item.gambar1 && !item.gambar2 && !item.gambar3"
                      class="text-xs text-slate-400"
                    >
                      Tidak ada gambar
                    </span>
                  </div>
                </td>
                <td class="px-5 py-3">
                  <div class="flex justify-end gap-2">
                    <button
                      type="button"
                      class="rounded-md px-2.5 py-1.5 text-xs font-medium text-red-600 transition hover:bg-red-50"
                      @click="bukaModalHapus(item)"
                    >
                      Hapus
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Pagination Sederhana -->
        <div
          v-if="pagination.last_page > 1"
          class="flex items-center justify-between border-t border-slate-200 px-5 py-3 text-sm text-slate-600"
        >
          <span>Halaman {{ pagination.current_page }} dari {{ pagination.last_page }}</span>
          <div class="flex gap-2">
            <button
              type="button"
              :disabled="pagination.current_page <= 1"
              class="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium hover:bg-slate-50 disabled:opacity-50"
              @click="fetchPemesanan(pagination.current_page - 1)"
            >
              Sebelumnya
            </button>
            <button
              type="button"
              :disabled="pagination.current_page >= pagination.last_page"
              class="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium hover:bg-slate-50 disabled:opacity-50"
              @click="fetchPemesanan(pagination.current_page + 1)"
            >
              Berikutnya
            </button>
          </div>
        </div>
      </section>
    </section>

    <!-- Modal Hapus -->
    <div
      v-if="itemToDelete"
      class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4"
    >
      <div class="w-full max-w-sm rounded-xl bg-white p-6 shadow-xl">
        <h3 class="text-lg font-bold text-slate-800">Hapus Data?</h3>
        <p class="mt-2 text-sm text-slate-600">
          Yakin ingin menghapus pemesanan
          <span class="font-semibold text-slate-800">{{ itemToDelete.produk?.name || 'ini' }}</span>?
          Data yang dihapus tidak bisa dikembalikan.
        </p>

        <div class="mt-6 flex justify-end gap-3">
          <button
            type="button"
            class="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            @click="itemToDelete = null"
          >
            Engga
          </button>
          <button
            type="button"
            class="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-500"
            @click="konfirmasiHapus"
          >
            Ya, Hapus
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
