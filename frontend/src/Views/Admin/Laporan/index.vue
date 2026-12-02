<script setup>
import { useLaporanAdminView } from '../../../Pages/Admin/Laporan/index.util'

const {
  formatRupiah,
  formatTanggal,
  laporans,
  summary,
  pagination,
  filters,
  isLoading,
  errorMessage,
  fetchLaporan,
  resetFilter,
  terapkanFilter,
} = useLaporanAdminView()
</script>

<template>
  <main class="flex-1 space-y-6 p-4 sm:p-6 lg:p-8">
    <!-- Header -->
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-base font-semibold text-slate-800">Laporan Penjualan</h2>
        <p class="text-sm text-slate-500">Rekap omzet dari pesanan yang sudah dikonfirmasi</p>
      </div>
      <button
        type="button"
        class="inline-flex items-center justify-center rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
        :disabled="isLoading"
        @click="fetchLaporan(pagination.current_page)"
      >
        Muat Ulang
      </button>
    </div>

    <!-- Teks Error -->
    <div v-if="errorMessage" class="rounded-lg bg-red-50 p-4 text-sm text-red-600">
      {{ errorMessage }}
    </div>

    <!-- Stat cards -->
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <div class="rounded-xl border border-slate-200 bg-white p-5">
        <p class="text-sm text-slate-500">Total Omzet</p>
        <p class="mt-2 text-2xl font-bold text-slate-900">{{ formatRupiah(summary.total_omzet) }}</p>
        <p class="mt-1 text-xs text-slate-500">Pesanan berstatus konfirmasi</p>
      </div>
      <div class="rounded-xl border border-slate-200 bg-white p-5">
        <p class="text-sm text-slate-500">Total Pesanan</p>
        <p class="mt-2 text-2xl font-bold text-slate-900">{{ summary.total_pesanan }}</p>
        <p class="mt-1 text-xs text-slate-500">Seluruh pesanan terkonfirmasi</p>
      </div>
      <div class="rounded-xl border border-slate-200 bg-white p-5">
        <p class="text-sm text-slate-500">Hari Ada Transaksi</p>
        <p class="mt-2 text-2xl font-bold text-slate-900">{{ summary.total_hari }}</p>
        <p class="mt-1 text-xs text-slate-500">Jumlah tanggal pada rekap</p>
      </div>
      <div class="rounded-xl border border-slate-200 bg-white p-5">
        <p class="text-sm text-slate-500">Rata-rata Omzet / Hari</p>
        <p class="mt-2 text-2xl font-bold text-slate-900">{{ formatRupiah(summary.rata_omzet) }}</p>
        <p class="mt-1 text-xs text-slate-500">Dihitung dari hari yang tampil</p>
      </div>
    </div>

    <!-- Filter -->
    <section class="rounded-xl border border-slate-200 bg-white p-5">
      <form class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4" @submit.prevent="terapkanFilter">
        <div>
          <label class="mb-1 block text-xs font-medium text-slate-500">Dari Tanggal</label>
          <input
            v-model="filters.dari"
            type="date"
            class="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-800 outline-none focus:border-blue-500"
          />
        </div>
        <div>
          <label class="mb-1 block text-xs font-medium text-slate-500">Sampai Tanggal</label>
          <input
            v-model="filters.sampai"
            type="date"
            class="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-800 outline-none focus:border-blue-500"
          />
        </div>

        <div class="flex items-end gap-2 sm:col-span-2">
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

    <!-- Tabel Rekap -->
    <section class="rounded-xl border border-slate-200 bg-white">
      <div class="border-b border-slate-200 px-5 py-4">
        <h3 class="text-base font-semibold text-slate-800">Rekap Per Tanggal</h3>
        <p class="text-sm text-slate-500">Total {{ pagination.total }} baris rekap</p>
      </div>

      <div class="overflow-x-auto">
        <table class="min-w-full text-left text-sm">
          <thead class="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-400">
            <tr>
              <th class="px-5 py-3 font-medium">No</th>
              <th class="px-5 py-3 font-medium">Tanggal</th>
              <th class="px-5 py-3 font-medium">Jumlah Pesanan</th>
              <th class="px-5 py-3 font-medium">Omzet</th>
            </tr>
          </thead>

          <tbody class="divide-y divide-slate-100">
            <tr v-if="isLoading">
              <td colspan="4" class="px-5 py-6 text-center text-slate-500">Memuat data...</td>
            </tr>

            <tr v-else-if="laporans.length === 0">
              <td colspan="4" class="px-5 py-6 text-center text-slate-500">Belum ada data laporan.</td>
            </tr>

            <tr v-else v-for="(item, index) in laporans" :key="item.id">
              <td class="px-5 py-3 text-slate-500">{{ pagination.from + index }}</td>
              <td class="px-5 py-3 font-medium text-slate-800">{{ formatTanggal(item.tanggal) }}</td>
              <td class="px-5 py-3 text-slate-600">{{ item.total_pesanan }} pesanan</td>
              <td class="px-5 py-3 font-medium text-slate-800">{{ formatRupiah(item.total_omzet) }}</td>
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
            @click="fetchLaporan(pagination.current_page - 1)"
          >
            Sebelumnya
          </button>
          <button
            type="button"
            :disabled="pagination.current_page >= pagination.last_page"
            class="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium hover:bg-slate-50 disabled:opacity-50"
            @click="fetchLaporan(pagination.current_page + 1)"
          >
            Berikutnya
          </button>
        </div>
      </div>
    </section>
  </main>
</template>
