<template>
  <main class="flex-1 space-y-6 p-4 sm:p-6 lg:p-8">

    <div
        v-if="message"
        class="rounded-lg border px-4 py-3 text-sm font-medium"
        :class="messageType === 'success'
          ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
          : 'border-red-200 bg-red-50 text-red-800'"
      >
        {{ message }}
  </div>

    <!-- Form Pengaturan Konten Beranda -->
    <form @submit.prevent="onSubmit" class="space-y-6 rounded-xl border border-slate-200 bg-white p-6">
      <div class="border-b border-slate-100 pb-4">
        <h2 class="text-lg font-bold text-slate-900">Pengaturan Konten Beranda</h2>
        <p class="text-sm text-slate-500">Kelola banner utama (maksimal 3 foto), sistem grading, dan testimoni.</p>
      </div>

      <!-- 1. Banner Utama -->
      <div class="space-y-4">
        <h3 class="text-sm font-semibold uppercase tracking-wider text-slate-400">Banner Utama</h3>

        <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label class="mb-1 block text-sm font-medium text-slate-700">Judul Banner</label>
            <input
              v-model="form.bannerjudul"
              type="text"
              placeholder="Contoh: Toko Elektronik Terpercaya"
              class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
            />
            <p v-if="errors.bannerjudul" class="mt-1 text-xs text-red-500">{{ errors.bannerjudul[0] }}</p>
          </div>

          <div>
            <label class="mb-1 block text-sm font-medium text-slate-700">Paragraf Banner</label>
            <input
              v-model="form.bannerparagraf"
              type="text"
              placeholder="Deskripsi singkat banner"
              class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
            />
            <p v-if="errors.bannerparagraf" class="mt-1 text-xs text-red-500">{{ errors.bannerparagraf[0] }}</p>
          </div>
        </div>



 <!-- Input 1 Gambar Background -->
        <div class="pt-2">
          <label class="mb-1 block text-sm font-medium text-slate-700">
            Gambar Background <span class="text-xs font-normal text-slate-500">(Pilih 1 foto)</span>
          </label>
          <input
            type="file"
            accept="image/jpeg,image/png,image/jpg,image/webp"
            @change="onBackgroundChange"
            class="block w-full text-sm text-slate-500 file:mr-4 file:rounded-lg file:border-0 file:bg-slate-900 file:px-4 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-slate-700"
          />
          <p v-if="errors.background" class="mt-1 text-xs text-red-500">{{ errors.background[0] }}</p>

          <!-- Preview Background Baru -->
          <div v-if="previewNewBg" class="mt-3">
            <p class="mb-1 text-xs font-medium text-amber-600">Preview Background Baru:</p>
            <img :src="previewNewBg" class="h-36 w-full rounded-lg border border-amber-300 object-cover sm:w-1/2" alt="Preview Background Baru" />
          </div>

          <!-- Preview Background Lama -->
          <div v-else-if="form.old_background" class="mt-3">
            <p class="mb-1 text-xs font-medium text-slate-500">Background Aktif Saat Ini:</p>
            <img :src="storageUrl + form.old_background" class="h-36 w-full rounded-lg border border-slate-200 object-cover sm:w-1/2" alt="Background Aktif" />
          </div>
        </div>



        <!-- Upload Gambar Maks 3 -->
        <div>
          <label class="mb-1 block text-sm font-medium text-slate-700">
            Gambar Banner <span class="text-xs font-normal text-slate-500">(Pilih maksimal 3 foto)</span>
          </label>
          <input
            type="file"
            multiple
            accept="image/jpeg,image/png,image/jpg,image/webp"
            @change="onFileChange"
            class="block w-full text-sm text-slate-500 file:mr-4 file:rounded-lg file:border-0 file:bg-slate-900 file:px-4 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-slate-700"
          />
          <p v-if="errors.gambar" class="mt-1 text-xs text-red-500">{{ errors.gambar[0] }}</p>

          <!-- Preview Foto Baru -->
          <div v-if="previewNewImages.length > 0" class="mt-4">
            <p class="mb-2 text-xs font-medium text-amber-600">Preview Foto Baru (Akan menggantikan foto lama):</p>
            <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div v-for="(img, index) in previewNewImages" :key="index" class="overflow-hidden rounded-lg border border-amber-300">
                <img :src="img" class="h-36 w-full object-cover" alt="Preview Baru" />
              </div>
            </div>
          </div>

          <!-- Preview Foto Lama dari Database -->
          <div v-else-if="form.old_gambar && form.old_gambar.length > 0" class="mt-4">
            <p class="mb-2 text-xs font-medium text-slate-500">Foto Banner Aktif ({{ form.old_gambar.length }}/3):</p>
            <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div v-for="(img, index) in form.old_gambar" :key="index" class="overflow-hidden rounded-lg border border-slate-200">
                <img :src="storageUrl + img" class="h-36 w-full object-cover" alt="Banner Aktif" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 2. Sistem Grading -->
      <div class="space-y-4 border-t border-slate-100 pt-6">
        <h3 class="text-sm font-semibold uppercase tracking-wider text-slate-400">Sistem Grading</h3>
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label class="mb-1 block text-sm font-medium text-slate-700">Sistem Grading 1</label>
            <input
              v-model="form.sistemgrading1"
              type="text"
              class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
            />
          </div>
          <div>
            <label class="mb-1 block text-sm font-medium text-slate-700">Sistem Grading 2</label>
            <input
              v-model="form.sistemgrading2"
              type="text"
              class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
            />
          </div>
          <div>
            <label class="mb-1 block text-sm font-medium text-slate-700">Sistem Grading 3</label>
            <input
              v-model="form.sistemgrading3"
              type="text"
              class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
            />
          </div>
        </div>
      </div>

      <!-- 3. Testimoni -->
      <div class="space-y-4 border-t border-slate-100 pt-6">
        <h3 class="text-sm font-semibold uppercase tracking-wider text-slate-400">Testimoni</h3>
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label class="mb-1 block text-sm font-medium text-slate-700">Testimoni 1</label>
            <textarea
              v-model="form.testimoni1"
              rows="2"
              class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
            ></textarea>
          </div>
          <div>
            <label class="mb-1 block text-sm font-medium text-slate-700">Testimoni 2</label>
            <textarea
              v-model="form.testimoni2"
              rows="2"
              class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
            ></textarea>
          </div>
          <div>
            <label class="mb-1 block text-sm font-medium text-slate-700">Testimoni 3</label>
            <textarea
              v-model="form.testimoni3"
              rows="2"
              class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
            ></textarea>
          </div>
        </div>
      </div>

      <!-- Tombol Submit -->
      <div class="flex justify-end border-t border-slate-100 pt-4">
        <button
          type="submit"
          :disabled="loading"
          class="rounded-lg bg-slate-900 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800 disabled:opacity-50"
        >
          {{ loading ? 'Menyimpan...' : 'Simpan Perubahan' }}
        </button>
      </div>
    </form>
  </main>
</template>

<script>
import { ref, onMounted } from 'vue'
import { useBeranda } from '../../composables/admin/useBeranda'

export default {
  name: 'AdminBeranda',
  setup() {
    const { form, loading, errors,
           fetchBeranda, handleFileUpload, 
          message, messageType, 
          handleBackgroundUpload,
          submitBeranda, } = useBeranda()

    const storageUrl = 'http://127.0.0.1:8000/storage/'
    const previewNewImages = ref([])
    const previewNewBg = ref(null)  

    const onFileChange = (event) => {
      handleFileUpload(event)
      previewNewImages.value = form.value.gambar.map((file) => URL.createObjectURL(file))
    }


    const onBackgroundChange = (event) => {  
        handleBackgroundUpload(event)
        const file = form.value.background
        previewNewBg.value = file ? URL.createObjectURL(file) : null
     }

    const onSubmit = async () => {
      await submitBeranda()
      previewNewImages.value = []
    }

    onMounted(() => {
      fetchBeranda()
    })

    return {
      form,
      loading,
      errors,
      storageUrl,
      previewNewImages,
      message,
      messageType, 
       previewNewBg, 
         onBackgroundChange, 
      onFileChange,
      onSubmit,
    }
  },
}
</script>
