<script setup>

import { createPemesananCrud } from '../../../../Pages/User/Crud/Pemesanan/create.util';

const{
      isLoading,
      errorMessage,
      tambahPemesanan,
      form,
      produk,
      formatRupiah,
      onFileChange,
}=createPemesananCrud()

</script>


<template>
  <section class="max-w-7xl mx-auto px-6 pt-28 pb-16">
    <!-- Header -->
    <div data-aos="fade-up" class="mb-6">
      <h1 class="text-2xl md:text-3xl font-bold text-gray-900">Form Pemesanan</h1>
      <p class="text-sm text-gray-500 mt-1">Isi detail pemesanan unit pilihan Anda.</p>
    </div>

    <!-- FORM TAMBAH PEMESANAN -->
    <section class="rounded-xl border border-slate-200 bg-white">
      <div class="border-b border-slate-200 px-5 py-4">
        <h3 class="text-base font-semibold text-slate-800">Tambah Pemesanan</h3>
        <p class="text-sm text-slate-500">
          {{ produk.name }} — {{ formatRupiah(produk.harga) }}
        </p>
      </div>

      <form class="space-y-4 p-5" @submit.prevent="tambahPemesanan(form)">
        <p
          v-if="errorMessage"
          class="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600"
        >
          {{ errorMessage }}
        </p>

        <!-- Opsi -->
        <div>
          <label class="mb-1.5 block text-sm font-medium text-slate-700">
            Opsi Pemesanan
          </label>
          <select
            v-model="form.opsi"
            class="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30"
          >
            <option value="">Beli Biasa</option>
            <option value="tukar_tambah">Tukar Tambah</option>
          </select>
        </div>

        <!-- Field khusus tukar tambah -->
        <div v-if="form.opsi === 'tukar_tambah'" class="space-y-4">
          <div>
            <label class="mb-1.5 block text-sm font-medium text-slate-700">
              No. HP
            </label>
            <input
              v-model="form.nohp"
              type="number"
              placeholder="Contoh: 081234567890"
              required
              class="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30"
            />
          </div>

          <div>
            <label class="mb-1.5 block text-sm font-medium text-slate-700">
              Gambar 1
            </label>
            <input
              type="file"
              accept="image/jpeg,image/png,image/jpg,image/webp"
              required
              class="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none transition file:mr-3 file:rounded-md file:border-0 file:bg-blue-50 file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-blue-600 hover:file:bg-blue-100 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30"
              @change="onFileChange('gambar1', $event)"
            />
          </div>

          <div>
            <label class="mb-1.5 block text-sm font-medium text-slate-700">
              Gambar 2
            </label>
            <input
              type="file"
              accept="image/jpeg,image/png,image/jpg,image/webp"
              required
              class="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none transition file:mr-3 file:rounded-md file:border-0 file:bg-blue-50 file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-blue-600 hover:file:bg-blue-100 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30"
              @change="onFileChange('gambar2', $event)"
            />
          </div>

          <div>
            <label class="mb-1.5 block text-sm font-medium text-slate-700">
              Gambar 3
            </label>
            <input
              type="file"
              accept="image/jpeg,image/png,image/jpg,image/webp"
              required
              class="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none transition file:mr-3 file:rounded-md file:border-0 file:bg-blue-50 file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-blue-600 hover:file:bg-blue-100 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30"
              @change="onFileChange('gambar3', $event)"
            />
          </div>
        </div>

        <!-- Tombol -->
        <div class="flex flex-col gap-2 sm:flex-row sm:justify-end">
          <RouterLink
            :to="{ name: 'user.pemesanan' }"
            class="rounded-lg border border-slate-300 px-4 py-2.5 text-center text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            Batal
          </RouterLink>
          <button
            type="submit"
            :disabled="isLoading"
            class="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500 active:bg-blue-700 disabled:opacity-50"
          >
            {{ isLoading ? 'Menyimpan...' : 'Kirim Pemesanan' }}
          </button>
        </div>
      </form>
    </section>
  </section>
</template>
