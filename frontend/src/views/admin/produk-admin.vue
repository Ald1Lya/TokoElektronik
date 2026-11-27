<template>
  <main class="flex-1 space-y-6 p-4 sm:p-6 lg:p-8">
    <!-- Header + tombol tambah -->
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-base font-semibold text-slate-800">Daftar Produk</h2>
        <p class="text-sm text-slate-500">Kelola produk toko Anda</p>
      </div>
      <RouterLink
        :to="{ name: 'admin.create.produk' }"
        class="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500 active:bg-blue-700"
      >
        Tambah Produk
      </RouterLink>
    </div>

    <!-- Teks Error -->
    <div v-if="errorMessage" class="rounded-lg bg-red-50 p-4 text-sm text-red-600">
      {{ errorMessage }}
    </div>

    <!-- TABEL PRODUK -->
    <section class="rounded-xl border border-slate-200 bg-white">
      <div class="flex flex-col gap-3 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 class="text-base font-semibold text-slate-800">Data Produk</h3>
          <p class="text-sm text-slate-500">Total {{ pagination.total }} Produk</p>
        </div>

        <!-- Input Search -->
        <input
          v-model="search"
          type="text"
          placeholder="Cari nama produk..."
          class="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-800 outline-none focus:border-blue-500 sm:w-64"
          @input="fetchProduk(1)"
        />
      </div>

      <div class="overflow-x-auto">
        <table class="min-w-full text-left text-sm">
          <thead class="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-400">
            <tr>
              <th class="px-5 py-3 font-medium">No</th>
              <th class="px-5 py-3 font-medium">SKU</th>
              <th class="px-5 py-3 font-medium">Kategori</th>
              <th class="px-5 py-3 font-medium">Nama Produk</th>
              <th class="px-5 py-3 font-medium">Harga</th>
              <th class="px-5 py-3 font-medium">Stok</th>
              <th class="px-5 py-3 font-medium">Batas Stok</th>
              <th class="px-5 py-3 font-medium">Brand</th>
              <th class="px-5 py-3 font-medium">Grade</th>
              <th class="px-5 py-3 font-medium">Deskripsi</th>
              <th class="px-5 py-3 font-medium">Gambar</th>
              <th class="px-5 py-3 font-medium text-right">Aksi</th>
            </tr>
          </thead>

          <tbody class="divide-y divide-slate-100">
            <tr v-if="isLoading">
              <td colspan="8" class="px-5 py-6 text-center text-slate-500">Memuat data...</td>
            </tr>

            <!-- Jika Kosong -->
            <tr v-else-if="produks.length === 0">
              <td colspan="8" class="px-5 py-6 text-center text-slate-500">Belum ada produk.</td>
            </tr>

            <!-- Looping Dari Laravel -->
            <tr v-else v-for="(item, index) in produks" :key="item.id">
              <td class="px-5 py-3 text-slate-500">
                {{ pagination.from + index }}
              </td>
              
              <td class="px-5 py-3 font-medium text-slate-800">
                {{ item.sku }}
              </td>
              <td class="px-5 py-3 text-slate-600">
                {{ item.kategori?.name || '-' }}
              </td>
              <td class="px-5 py-3 font-medium text-slate-800">
                {{ item.name }}
              </td>
              <td class="px-5 py-3 font-medium text-slate-800">
                Rp {{ Number(item.harga).toLocaleString('id-ID') }}
              </td>
              <td class="px-5 py-3 text-slate-600">
                {{ item.stok }}
              </td>
              <td class="px-5 py-3 text-slate-600">
                {{ item.batas_stok }}
              </td>
              <td class="px-5 py-3 text-slate-600">
                {{ item.brand?.name || '-' }}
              </td>
              <td class="px-5 py-3 text-slate-600">
                {{ item.grade }}
              </td>
              <td class="px-5 py-3 text-slate-600">
                {{ item.deskripsi }}
              </td>
              <td class="px-5 py-3">
                <img
                  v-if="item.gambar"
                  :src="`http://127.0.0.1:8000/storage/${item.gambar}`"
                  :alt="item.name"
                  class="h-12 w-12 rounded-lg border border-slate-200 object-cover"
                />
                <span v-else class="text-xs text-slate-400">Tidak ada gambar</span>
              </td>
              <td class="px-5 py-3">
                <div class="flex justify-end gap-2">
                  <RouterLink
                    :to="{ name: 'admin.edit.produk', query: { id: item.id } }"
                    class="rounded-md px-2.5 py-1.5 text-xs font-medium text-blue-600 transition hover:bg-blue-50"
                  >
                    Edit
                  </RouterLink>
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
            @click="fetchProduk(pagination.current_page - 1)"
          >
            Sebelumnya
          </button>
          <button
            type="button"
            :disabled="pagination.current_page >= pagination.last_page"
            class="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium hover:bg-slate-50 disabled:opacity-50"
            @click="fetchProduk(pagination.current_page + 1)"
          >
            Berikutnya
          </button>
        </div>
      </div>
    </section>
  </main>

  <!-- Modal Hapus -->
  <div
    v-if="itemToDelete"
    class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4"
  >
    <div class="w-full max-w-sm rounded-xl bg-white p-6 shadow-xl">
      <h3 class="text-lg font-bold text-slate-800">Hapus Data?</h3>
      <p class="mt-2 text-sm text-slate-600">
        Yakin ingin menghapus <span class="font-semibold text-slate-800">{{ itemToDelete.name }}</span>? Data yang dihapus tidak bisa dikembalikan.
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
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useProduk } from '../../composables/admin/useProduk'

const {
  produks,
  pagination,
  search,
  isLoading,
  errorMessage,
  fetchProduk,
  hapusProduk,
} = useProduk()

const itemToDelete = ref(null)

onMounted(() => {
  fetchProduk()
})

function bukaModalHapus(item) {
  itemToDelete.value = item
}

async function konfirmasiHapus() {
  if (!itemToDelete.value) return
  await hapusProduk(itemToDelete.value.id)
  itemToDelete.value = null
}
</script>