<script setup>
import { usePemesananAdminView } from '../../../Pages/Admin/Pemesanan/index.util'

const {
  formatGambar,
  formatRupiah,
  formatTanggal,
  pemesanans,
  pagination,
  filters,
  isLoading,
  errorMessage,
  successMessage,
  itemAksi,
  noAdmin,
  fetchPemesanan,
  terapkanFilter,
  bukaKonfirmasi,
  bukaBatal,
  tutupAksi,
  simpanAksi,
  statusClass,
} = usePemesananAdminView()
</script>

<template>
  <main class="flex-1 space-y-6 p-4 sm:p-6 lg:p-8">
    <!-- Header -->
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-base font-semibold text-slate-800">Kelola Pemesanan</h2>
        <p class="text-sm text-slate-500">Konfirmasi atau batalkan pesanan user</p>
      </div>
      <button
        type="button"
        class="inline-flex items-center justify-center rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
        :disabled="isLoading"
        @click="fetchPemesanan(pagination.current_page)"
      >
        Muat Ulang
      </button>
    </div>

    <!-- Teks Error -->
    <div v-if="errorMessage" class="rounded-lg bg-red-50 p-4 text-sm text-red-600">
      {{ errorMessage }}
    </div>

    <!-- Teks Sukses -->
    <div v-if="successMessage" class="rounded-lg bg-green-50 p-4 text-sm text-green-600">
      {{ successMessage }}
    </div>

    <!-- Filter -->
    <section class="rounded-xl border border-slate-200 bg-white p-5">
      <form class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4" @submit.prevent="terapkanFilter">
        <div class="lg:col-span-2">
          <label class="mb-1 block text-xs font-medium text-slate-500">Cari</label>
          <input
            v-model="filters.search"
            type="text"
            placeholder="Nama user, email, produk, no admin..."
            class="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-800 outline-none focus:border-blue-500"
          />
        </div>
        <div>
          <label class="mb-1 block text-xs font-medium text-slate-500">Status</label>
          <select
            v-model="filters.status"
            class="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-800 outline-none focus:border-blue-500"
          >
            <option value="">Semua</option>
            <option value="pending">Pending</option>
            <option value="konfirmasi">Konfirmasi</option>
            <option value="batal">Batal</option>
          </select>
        </div>
        <div class="flex items-end gap-2">
          <button
            type="submit"
            class="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-500 active:bg-blue-700 disabled:opacity-50"
            :disabled="isLoading"
          >
            Terapkan
          </button>
          <button
            type="button"
            class="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            @click="resetFilter"
          >
            Reset
          </button>
        </div>
      </form>
    </section>

    <!-- Tabel Pemesanan -->
    <section class="rounded-xl border border-slate-200 bg-white">
      <div class="border-b border-slate-200 px-5 py-4">
        <h3 class="text-base font-semibold text-slate-800">Data Pemesanan</h3>
        <p class="text-sm text-slate-500">Total {{ pagination.total }} pesanan</p>
      </div>

      <div class="overflow-x-auto">
        <table class="min-w-full text-left text-sm">
          <thead class="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-400">
            <tr>
              <th class="px-5 py-3 font-medium">No</th>
              <th class="px-5 py-3 font-medium">Tanggal</th>
              <th class="px-5 py-3 font-medium">User</th>
              <th class="px-5 py-3 font-medium">Produk</th>
              <th class="px-5 py-3 font-medium">Opsi</th>
              <th class="px-5 py-3 font-medium">No Admin</th>
              <th class="px-5 py-3 font-medium">Status</th>
              <th class="px-5 py-3 font-medium">Harga</th>
              <th class="px-5 py-3 text-right font-medium">Aksi</th>
            </tr>
          </thead>

          <tbody class="divide-y divide-slate-100">
            <tr v-if="isLoading">
              <td colspan="9" class="px-5 py-6 text-center text-slate-500">Memuat data...</td>
            </tr>

            <tr v-else-if="pemesanans.length === 0">
              <td colspan="9" class="px-5 py-6 text-center text-slate-500">Belum ada data pemesanan.</td>
            </tr>

            <tr v-else v-for="(item, index) in pemesanans" :key="item.id">
              <td class="px-5 py-3 text-slate-500">{{ pagination.from + index }}</td>
              <td class="px-5 py-3 text-slate-600">{{ formatTanggal(item.created_at) }}</td>
              <td class="px-5 py-3">
                <p class="font-medium text-slate-800">{{ item.user?.name || '-' }}</p>
                <p class="text-xs text-slate-500">{{ item.user?.email || '-' }}</p>
              </td>
              <td class="px-5 py-3">
                <div class="flex items-center gap-3">
                  <img
                    :src="formatGambar(item.produk?.gambar)"
                    :alt="item.produk?.name || 'Produk'"
                    class="h-10 w-10 rounded-lg object-cover"
                  />
                  <span class="font-medium text-slate-800">{{ item.produk?.name || '-' }}</span>
                </div>
              </td>
              <td class="px-5 py-3 text-slate-600">
                {{ item.opsi === 'tukar_tambah' ? 'Tukar Tambah' : 'Beli Biasa' }}
              </td>
              <td class="px-5 py-3 text-slate-600">{{ item.no_admin || '-' }}</td>
              <td class="px-5 py-3">
                <span
                  class="inline-flex rounded-full border px-2.5 py-1 text-xs font-medium capitalize"
                  :class="statusClass(item.status)"
                >
                  {{ item.status }}
                </span>
              </td>
              <td class="px-5 py-3 font-medium text-slate-800">
                {{ formatRupiah(item.produk?.harga) }}
              </td>
              <td class="px-5 py-3 text-right">
                <div v-if="item.status === 'pending'" class="flex justify-end gap-2">
                  <button
                    type="button"
                    class="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-500 disabled:opacity-50"
                    :disabled="isLoading"
                    @click="bukaKonfirmasi(item)"
                  >
                    Konfirmasi
                  </button>
                  <button
                    type="button"
                    class="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                    :disabled="isLoading"
                    @click="bukaBatal(item)"
                  >
                    Batalkan
                  </button>
                </div>
                <span v-else class="text-slate-400">-</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination -->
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
  </main>

  <!-- Modal Konfirmasi / Batal -->
  <div
    v-if="itemAksi"
    class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
  >
    <div class="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
      <h3 class="text-lg font-bold text-slate-800">
        {{ itemAksi.status === 'konfirmasi' ? 'Konfirmasi Pesanan' : 'Batalkan Pesanan' }}
      </h3>

      <p class="mt-2 text-sm text-slate-600">
        <template v-if="itemAksi.status === 'konfirmasi'">
          Konfirmasi pesanan
          <span class="font-semibold text-slate-800">{{ itemAksi.item.produk?.name }}</span>
          oleh
          <span class="font-semibold text-slate-800">{{ itemAksi.item.user?.name }}</span>?
        </template>
        <template v-else>
          Yakin ingin membatalkan pesanan
          <span class="font-semibold text-slate-800">{{ itemAksi.item.produk?.name }}</span>
          oleh
          <span class="font-semibold text-slate-800">{{ itemAksi.item.user?.name }}</span>?
        </template>
      </p>

      <div v-if="itemAksi.status === 'konfirmasi'" class="mt-4">
        <label class="mb-1 block text-xs font-medium text-slate-500">
          No Admin <span class="text-red-500">*</span>
        </label>
        <input
          v-model="noAdmin"
          type="text"
          placeholder="Isi nomor admin..."
          class="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-800 outline-none focus:border-blue-500"
        />
        <p class="mt-1 text-xs text-slate-400">Wajib diisi saat konfirmasi pesanan.</p>
      </div>

      <div class="mt-6 flex justify-end gap-3">
        <button
          type="button"
          class="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          @click="tutupAksi"
        >
          Batal
        </button>
        <button
          type="button"
          class="rounded-lg px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
          :class="itemAksi.status === 'konfirmasi' ? 'bg-emerald-600 hover:bg-emerald-500' : 'bg-red-600 hover:bg-red-500'"
          :disabled="isLoading || (itemAksi.status === 'konfirmasi' && !noAdmin.trim())"
          @click="simpanAksi"
        >
          {{ itemAksi.status === 'konfirmasi' ? 'Ya, Konfirmasi' : 'Ya, Batalkan' }}
        </button>
      </div>
    </div>
  </div>
</template>
