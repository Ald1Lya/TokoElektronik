<script setup>
import { reactive, ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useProduk } from '../../../../composables/admin/useProduk'
import { useKategori } from '../../../../composables/admin/useKategori'
import { useBrand } from '../../../../composables/admin/useBrand'

const route = useRoute()
const { isLoading, errorMessage, fetchProdukById, editProduk } = useProduk()
const { kategoris, fetchKategori } = useKategori()
const { brands, fetchBrand } = useBrand()

const produkId = route.query.id
const currentSku = ref('')

const form = reactive({
  name: '',
  kategori_id: '',
  brand_id: '',
  harga: '',
  stok: '',
  batas_stok: '',
  grade: '',
  deskripsi: '',
  status: 'aktif',
  gambar: null,
})

function onFileChange(e) {
  form.gambar = e.target.files?.[0] || null
}

onMounted(async () => {
  // Muat kategori dan brand bersamaan sebelum mengisi data produk
  await Promise.all([fetchKategori(), fetchBrand()])

  if (!produkId) return
  const data = await fetchProdukById(produkId)
  if (!data) return

  currentSku.value = data.sku ?? '-'
  form.name = data.name ?? ''
  form.kategori_id = data.kategori_id ?? ''
  form.brand_id = data.brand_id ?? ''
  form.harga = data.harga ?? ''
  form.stok = data.stok ?? ''
  form.batas_stok = data.batas_stok ?? ''
  form.grade = data.grade ?? ''
  form.deskripsi = data.deskripsi ?? ''
  form.status = data.status ?? 'aktif'
})
</script>

<template>
  <!-- FORM EDIT PRODUK -->
  <section class="rounded-xl border border-slate-200 bg-white">
    <div class="border-b border-slate-200 px-5 py-4">
      <h3 class="text-base font-semibold text-slate-800">Edit Produk</h3>
      <p class="text-sm text-slate-500">Ubah data produk</p>
    </div>

    <form class="space-y-4 p-5" @submit.prevent="editProduk(produkId, form)">
      <p
        v-if="errorMessage"
        class="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600"
      >
        {{ errorMessage }}
      </p>

      <!-- SKU (Read-only) -->
      <div>
        <label class="mb-1.5 block text-sm font-medium text-slate-700">
          SKU (Otomatis)
        </label>
        <input
          :value="currentSku"
          type="text"
          readonly
          disabled
          class="w-full cursor-not-allowed rounded-lg border border-slate-200 bg-slate-100 px-4 py-2.5 text-sm font-mono text-slate-600"
        />
        <p class="mt-1 text-xs text-slate-400">
          SKU diperbarui otomatis jika kategori, brand, atau grade diubah.
        </p>
      </div>

      <!-- Nama Produk -->
      <div>
        <label class="mb-1.5 block text-sm font-medium text-slate-700">
          Nama Produk
        </label>
        <input
          v-model="form.name"
          type="text"
          placeholder="Contoh: Xiaomi Redmi Note 13"
          required
          class="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30"
        />
      </div>

      <!-- Kategori -->
      <div>
        <label class="mb-1.5 block text-sm font-medium text-slate-700">
          Kategori
        </label>
        <select
          v-model="form.kategori_id"
          required
          class="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30"
        >
          <option value="" disabled>-- Pilih Kategori --</option>
          <option
            v-for="kat in kategoris"
            :key="kat.id"
            :value="kat.id"
          >
            {{ kat.name }}
          </option>
        </select>
      </div>

      <!-- Brand -->
      <div>
        <label class="mb-1.5 block text-sm font-medium text-slate-700">
          Brand
        </label>
        <select
          v-model="form.brand_id"
          required
          class="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30"
        >
          <option value="" disabled>-- Pilih Brand --</option>
          <option
            v-for="brand in brands"
            :key="brand.id"
            :value="brand.id"
          >
            {{ brand.name }}
          </option>
        </select>
      </div>

      <!-- Harga -->
      <div>
        <label class="mb-1.5 block text-sm font-medium text-slate-700">
          Harga
        </label>
        <input
          v-model="form.harga"
          type="number"
          min="0"
          placeholder="Contoh: 2500000"
          required
          class="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30"
        />
      </div>

      <!-- Grade -->
      <div>
        <label class="mb-1.5 block text-sm font-medium text-slate-700">
          Grade
        </label>
        <select
          v-model="form.grade"
          required
          class="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30"
        >
          <option value="" disabled>-- Pilih Grade --</option>
          <option value="likenew">Like New</option>
          <option value="good">Good</option>
          <option value="minus">Minus</option>
        </select>
      </div>

      <!-- Stok & Batas Stok -->
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label class="mb-1.5 block text-sm font-medium text-slate-700">
            Stok
          </label>
          <input
            v-model="form.stok"
            type="number"
            min="0"
            placeholder="Contoh: 10"
            required
            class="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30"
          />
        </div>
        <div>
          <label class="mb-1.5 block text-sm font-medium text-slate-700">
            Batas Stok
          </label>
          <input
            v-model="form.batas_stok"
            type="number"
            min="0"
            placeholder="Contoh: 3"
            required
            class="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30"
          />
        </div>
      </div>

      <!-- Deskripsi -->
      <div>
        <label class="mb-1.5 block text-sm font-medium text-slate-700">
          Deskripsi (opsional)
        </label>
        <textarea
          v-model="form.deskripsi"
          rows="3"
          maxlength="255"
          placeholder="Tulis spesifikasi singkat atau kondisi produk..."
          class="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30"
        ></textarea>
      </div>

      <!-- Status -->
      <div>
        <label class="mb-1.5 block text-sm font-medium text-slate-700">
          Status
        </label>
        <select
          v-model="form.status"
          class="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30"
        >
          <option value="aktif">Aktif</option>
          <option value="nonaktif">Nonaktif</option>
        </select>
      </div>

      <!-- Gambar -->
      <div>
        <label class="mb-1.5 block text-sm font-medium text-slate-700">
          Gambar (opsional)
        </label>
        <input
          type="file"
          accept="image/jpeg,image/png,image/jpg,image/webp"
          class="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none transition file:mr-3 file:rounded-md file:border-0 file:bg-blue-50 file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-blue-600 hover:file:bg-blue-100 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30"
          @change="onFileChange"
        />
        <p class="mt-1 text-xs text-slate-400">
          Biarkan kosong jika tidak ingin mengganti gambar.
        </p>
      </div>

      <!-- Tombol -->
      <div class="flex flex-col gap-2 sm:flex-row sm:justify-end">
        <RouterLink
          :to="{ name: 'admin.produk' }"
          class="rounded-lg border border-slate-300 px-4 py-2.5 text-center text-sm font-medium text-slate-700 transition hover:bg-slate-50"
        >
          Batal
        </RouterLink>
        <button
          type="submit"
          :disabled="isLoading"
          class="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500 active:bg-blue-700 disabled:opacity-50"
        >
          {{ isLoading ? 'Menyimpan...' : 'Simpan Perubahan' }}
        </button>
      </div>
    </form>
  </section>
</template>