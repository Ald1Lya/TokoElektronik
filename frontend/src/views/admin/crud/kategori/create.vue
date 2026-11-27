<script setup>
import { reactive } from 'vue'
import { useKategori } from '../../../../composables/admin/useKategori'

const { isLoading, errorMessage, tambahKategori } = useKategori()

const form = reactive({
  name: '',
  deskripsi: '',
})
</script>




<template>
   <!-- FORM TAMBAH  -->
        <section class="rounded-xl border border-slate-200 bg-white">
          <div class="border-b border-slate-200 px-5 py-4">
            <h3 class="text-base font-semibold text-slate-800">Edit Kategori</h3>
            <p class="text-sm text-slate-500">Ubah Isi Kategori</p>
          </div>

          <form class="space-y-4 p-5" @submit.prevent="tambahKategori(form)">
            <p v-if="errorMessage" class="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
              {{ errorMessage }}
            </p>
            <div>
              <label for="nama" class="mb-1.5 block text-sm font-medium text-slate-700">
                Nama Kategori
              </label>

                            <!-- yang awalnya id diganti pake v-model pada input -->
              <input
                v-model="form.name"
                type="text"
                placeholder="Contoh: Smartphone"
                required
                class="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30"
              />
            </div>

            <div>
              <label for="deskripsi" class="mb-1.5 block text-sm font-medium text-slate-700">
                Deskripsi
              </label>
              <textarea
                v-model="form.deskripsi"
                rows="3"
                placeholder="Deskripsi singkat kategori (opsional)"
                class="w-full resize-none rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30"
              />
            </div>

            <div class="flex flex-col gap-2 sm:flex-row sm:justify-end">
              <RouterLink :to="{name: 'admin.kategori'}"
                type="button"
                class="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
              >
                Batal
              </RouterLink>
              <button
                type="submit"
                :disabled="isLoading"
                class="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500 active:bg-blue-700"
              >
              {{ isLoading ? 'Menyimpan...' : 'Simpan Kategori' }}
                Simpan
              </button>
            </div>
          </form>
        </section>


</template>