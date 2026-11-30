<script setup>
import { useKategoriAdminView } from '../../../Pages/Admin/Kategori/index.util';

const{
    kategoris,
    isLoading,
    pagination,
    errorMessage,
    successMessage,
    itemToDelete,
    isDeleting,
    fetchKategori,
    hapusKategori,
    bukaModalHapus,
    konfirmasiHapus,
}=useKategoriAdminView()


</script>


<template>
  <div class="flex-1">
    <main class="space-y-6 p-4 sm:p-6 lg:p-8">
      <!-- Header + tombol tambah -->
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-base font-semibold text-slate-800">Daftar Kategori</h2>
          <p class="text-sm text-slate-500">Kelola kategori produk toko Anda</p>
        </div>
        <RouterLink
          :to="{ name: 'admin.create.kategori' }"
          class="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500 active:bg-blue-700"
        >
          Tambah Kategori
        </RouterLink>
      </div>

      <!-- Teks Error -->
      <div v-if="errorMessage" class="rounded-lg bg-red-50 p-4 text-sm text-red-600">
        {{ errorMessage }}
      </div>

      <!-- Teks Sukses -->
      <div v-if="successMessage" class="rounded-lg bg-green-50 p-4 text-sm text-green-600">
        {{ successMessage }}
      </div>

      <!-- TABEL KATEGORI -->
      <section class="rounded-xl border border-slate-200 bg-white">
        <div class="border-b border-slate-200 px-5 py-4">
          <h3 class="text-base font-semibold text-slate-800">Data Kategori</h3>
          <p class="text-sm text-slate-500">
            Total {{ pagination?.total ?? kategoris?.length ?? 0 }} kategori
          </p>
        </div>

        <div class="overflow-x-auto">
          <table class="min-w-full text-left text-sm">
            <thead class="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-400">
              <tr>
                <th class="px-5 py-3 font-medium">No</th>
                <th class="px-5 py-3 font-medium">Nama Kategori</th>
                <th class="px-5 py-3 font-medium">Deskripsi</th>
                <th class="px-5 py-3 font-medium">Jumlah Produk</th>
                <th class="px-5 py-3 font-medium text-right">Aksi</th>
              </tr>
            </thead>

            <tbody class="divide-y divide-slate-100">
              <tr v-if="isLoading">
                <td colspan="5" class="px-5 py-6 text-center text-slate-500">
                  Memuat data...
                </td>
              </tr>

              <tr v-else-if="!kategoris || kategoris.length === 0">
                <td colspan="5" class="px-5 py-6 text-center text-slate-500">
                  Belum ada kategori.
                </td>
              </tr>

              <tr v-else v-for="(item, index) in kategoris" :key="item.id">
                <td class="px-5 py-3 text-slate-500">
                  {{ (pagination?.from ?? 1) + index }}
                </td>
                <td class="px-5 py-3 font-medium text-slate-800">{{ item.name }}</td>
                <td class="px-5 py-3 text-slate-600">{{ item.deskripsi || '-' }}</td>
                <td class="px-5 py-3 text-slate-600">{{ item.produk_count ?? 0 }}</td>
                <td class="px-5 py-3">
                  <div class="flex justify-end gap-2">
                    <RouterLink
                      :to="{ name: 'admin.edit.kategori', query: { id: item.id } }"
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

        <!-- FOOTER PAGINATION -->
        <div
          v-if="(pagination?.last_page ?? 1) > 1"
          class="flex flex-col items-center justify-between gap-3 border-t border-slate-200 px-5 py-3.5 sm:flex-row"
        >
          <p class="text-xs text-slate-500">
            Halaman <span class="font-semibold text-slate-700">{{ pagination.current_page }}</span> dari
            <span class="font-semibold text-slate-700">{{ pagination.last_page }}</span>
          </p>

          <div class="flex items-center gap-1.5">
            <button
              type="button"
              :disabled="pagination.current_page === 1 || isLoading"
              @click="fetchKategori(pagination.current_page - 1)"
              class="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Sebelumnya
            </button>

            <button
              v-for="page in pagination.last_page"
              :key="page"
              type="button"
              :disabled="isLoading"
              @click="fetchKategori(page)"
              :class="[
                'rounded-lg px-3 py-1.5 text-xs font-medium transition',
                page === pagination.current_page
                  ? 'bg-blue-600 text-white'
                  : 'border border-slate-200 text-slate-600 hover:bg-slate-50'
              ]"
            >
              {{ page }}
            </button>

            <button
              type="button"
              :disabled="pagination.current_page === pagination.last_page || isLoading"
              @click="fetchKategori(pagination.current_page + 1)"
              class="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Berikutnya
            </button>
                    <button
                      type="button"
                      class="rounded-md px-2.5 py-1.5 text-xs font-medium text-red-600 transition hover:bg-red-50"
                      @click="bukaModalHapus(item)"
                    >
                      Hapus
                    </button>
          </div>
        </div>
      </section>
    </main>

    <!-- Modal Hapus -->
    <Teleport to="body">
      <div
        v-if="itemToDelete"
        class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
      >
        <div class="w-full max-w-sm rounded-xl bg-white p-6 shadow-xl">
          <h3 class="text-lg font-bold text-slate-800">Hapus Data?</h3>
          <p class="mt-2 text-sm text-slate-600">
            Yakin ingin menghapus <span class="font-semibold text-slate-800">{{ itemToDelete.name }}</span>? Data yang dihapus tidak bisa dikembalikan.
          </p>

          <div class="mt-6 flex justify-end gap-3">
            <button
              type="button"
              :disabled="isDeleting"
              class="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
              @click="itemToDelete = null"
            >
              Batal
            </button>
            <button
              type="button"
              :disabled="isDeleting"
              class="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-500 disabled:opacity-50"
              @click="konfirmasiHapus"
            >
              {{ isDeleting ? 'Menghapus...' : 'Ya, Hapus' }}
            </button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

