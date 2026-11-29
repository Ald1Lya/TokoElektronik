# 🏗️ Arsitektur Frontend — Cheat Sheet Offline

> **Prinsip utama:** Pisahkan kode jadi **4 layer** supaya mudah dibaca, di-debug, dan di-maintain.
> Analoginya sama persis kayak arsitektur Laravel yang sudah kamu kenal.

---

##  Peta Folder & Analogi Laravel

```
src/
├── Api/              → routes/api.php        (Daftar endpoint)
├── Composables/
│   ├── Auth/         → AuthService           (Login, register, logout)
│   └── Master/       → Service / Model       (Kurir & gudang data)
├── Pages/            → Controller            (Pengganti <script setup>)
│   ├── Admin/
│   │   └── Crud/     → CRUD Controller       (Form create/edit per fitur)
│   ├── Auth/
│   └── User/
├── Views/            → Blade template        (Murni tampilan HTML)
│   └── *.vue
└── Format/           → Helper / Accessor     (Formatter global)
    └── format.js
```

---

## 1️ `src/Api/*.api.js` — Daftar Endpoint

**Analogi Laravel:** `routes/api.php`

File ini **hanya** berisi daftar fungsi Axios yang mengarah ke backend.
Tidak ada logic, tidak ada state, tidak ada try/catch.

```js
// contoh: produk.api.js
import api from './axios.js'

export const getProdukApi    = (params) => api.get('/admin/produk', { params })
export const getProdukByIdApi = (id)    => api.get(`/admin/produk/${id}`)
export const createProdukApi  = (data)  => api.post('/admin/produk', data, {
  headers: { 'Content-Type': 'multipart/form-data' },
})
export const deleteProdukApi  = (id)    => api.delete(`/admin/produk/${id}`)
```

###  Aturan Update dengan Gambar

Kalau endpoint **update mengirim file/gambar**, Laravel tidak bisa baca
`multipart/form-data` lewat method `PUT`. Solusinya:

```js
//  BENAR — pakai axios.post() + _method: 'PUT'
export const updateProdukApi = (id, data) => {
  data.append('_method', 'PUT')          // Laravel akan baca ini sebagai PUT
  return api.post(`/admin/produk/${id}`, data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
}

//  SALAH — file/gambar tidak akan terbaca di backend
export const updateProdukApi = (id, data) => api.put(`/admin/produk/${id}`, data)
```

**Kenapa?**
- Browser mengirim `PUT` request dengan `multipart/form-data`, tapi PHP tidak mem-parse body-nya.
- Trick `_method: 'PUT'` memanfaatkan fitur **method spoofing** bawaan Laravel.

---

## 2️`src/Composables/Master/use*.js` — Kurir & Gudang Data

**Analogi Laravel:** `app/Services/ProdukService.php` + `app/Models/Produk.php`

Tugasnya:
- Memanggil fungsi dari `*.api.js`
- Menangani `try/catch` dan error message
- Menyimpan data mentah di `ref()` (seperti property Model)
- Mengatur `isLoading`, `pagination`

**DILARANG** di file ini:
-  Menyimpan state form input (`form = reactive({...})`)
-  Logic preview file / `URL.createObjectURL`
-  Logic spesifik satu halaman

```js
// contoh: useProduk.js
import { ref } from 'vue'
import router from '../../Router'
import { getProdukApi, createProdukApi, ... } from '../../Api/produk.api'

export function useProduk() {
  const produks    = ref([])
  const isLoading  = ref(false)
  const errorMessage = ref('')
  const pagination = ref({ current_page: 1, last_page: 1, total: 0 })

  async function fetchProduk(page = 1) {
    isLoading.value = true
    try {
      const res = await getProdukApi({ page })
      produks.value = res.data.data.data
      // ... isi pagination
    } catch { errorMessage.value = 'Gagal memuat data.' }
    finally { isLoading.value = false }
  }

  async function tambahProduk(formData) {
    isLoading.value = true
    try {
      await createProdukApi(formData)
      router.push({ name: 'admin.produk' })
    } catch (err) {
      errorMessage.value = err.response?.data?.message || 'Gagal.'
    } finally { isLoading.value = false }
  }

  return { produks, isLoading, errorMessage, pagination, fetchProduk, tambahProduk }
}
```

---

## 3️ `src/Pages/<Role>/<Fitur>/*.util.js` — Pengganti `<script setup>`

**Analogi Laravel:** `app/Http/Controllers/ProdukController@edit`

Ini adalah "Controller" untuk **satu halaman spesifik**.
Isinya **murni pengganti `<script setup>`** supaya file `.vue` tetap bersih.
Di sinilah kamu taruh state form, handler tombol, dan lifecycle `onMounted`.

> **Posisi folder:** `src/Pages/` sejajar dengan `src/Composables/`, **bukan** di dalamnya.

### Kerangka Standar 4 Blok

```js
import { reactive, ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useProduk } from '../../../../Composables/Master/useProduk'
import { STORAGE_URL } from '../../../../Format/format'

export function editProdukCrud() {

  // ═══════════════════════════════════════════
  // BLOK 1 — Setup / Imports
  // ═══════════════════════════════════════════
  const route = useRoute()
  const produkId = route.query.id
  const { isLoading, errorMessage, fetchProdukById, editProduk } = useProduk()

  // ═══════════════════════════════════════════
  // BLOK 2 — State halaman (ref / reactive)
  // ═══════════════════════════════════════════
  const preview  = ref(null)
  const oldImage = ref(null)

  const form = reactive({
    name: '',
    harga: '',
    gambar: null,
    // ... field lainnya
  })

  // ═══════════════════════════════════════════
  // BLOK 3 — Event Handlers (aksi user)
  // ═══════════════════════════════════════════
  function onFileChange(e) {
    const file = e.target.files?.[0] || null
    form.gambar = file
    preview.value = file
      ? URL.createObjectURL(file)   // File baru → preview lokal
      : oldImage.value              // Batal pilih → balik ke gambar server
  }

  async function handleSubmit() {
    const fd = new FormData()
    fd.append('name', form.name)
    if (form.gambar) fd.append('gambar', form.gambar)
    await editProduk(produkId, fd)
  }

  // ═══════════════════════════════════════════
  // BLOK 4 — onMounted & return
  // ═══════════════════════════════════════════
  onMounted(async () => {
    const data = await fetchProdukById(produkId)
    if (data) {
      form.name  = data.name ?? ''
      form.harga = data.harga ?? ''
      if (data.gambar) {
        const url = `${STORAGE_URL}/${data.gambar}`
        oldImage.value = url
        preview.value  = url
      }
    }
  })

  //  WAJIB return semua yang dipakai di template .vue
  return {
    isLoading, errorMessage, form,
    preview, onFileChange, handleSubmit,
  }
}
```

### Checklist sebelum selesai menulis `*.util.js`:

- [ ] Semua `ref`/`reactive` yang dipakai di template sudah masuk `return`?
- [ ] `onMounted` sudah dipanggil (bukan cuma di-import)?
- [ ] Tidak ada `axios` langsung di sini? (harus lewat composable)
- [ ] Form dikirim sebagai `FormData` kalau ada file?

---

## 4️ `src/Views/<Role>/<Fitur>/*.vue` — Tampilan (Blade)

**Analogi Laravel:** `resources/views/admin/produk/edit.blade.php`

File `.vue` ini **murni tampilan**. Bagian `<script setup>` cuma 1-2 baris:

```vue
<script setup>
import { editProdukCrud } from '../../Pages/Admin/Crud/Produk/edit.util'

const {
  isLoading, errorMessage, form,
  preview, onFileChange, handleSubmit,
} = editProdukCrud()
</script>

<template>
  <!-- HTML + Tailwind CSS di sini -->
  <form @submit.prevent="handleSubmit">
    <input v-model="form.name" />
    <input type="file" @change="onFileChange" />
    <img v-if="preview" :src="preview" />
    <button :disabled="isLoading">Simpan</button>
  </form>
</template>
```

**DILARANG** di file `.vue`:
-  Menulis fungsi/logic panjang di `<script setup>`
-  Import `axios` langsung
-  Deklarasi `reactive()` / `ref()` untuk form

---

## 5️ `src/Format/format.js` — Helper Global

**Analogi Laravel:** `app/Helpers/` atau `Accessor` di Model

```js
// Base URL untuk gambar dari storage Laravel
export const STORAGE_URL = 'http://localhost:8000/storage'

// Format angka jadi Rupiah
export function formatRupiah(angka) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(angka)
}
```

---

##  Aturan Penanganan Gambar

Ada 2 skenario preview gambar di halaman Edit:

| Skenario | Cara | Contoh |
|----------|------|--------|
| **Gambar baru** (user baru pilih file) | `URL.createObjectURL(file)` | `preview = URL.createObjectURL(e.target.files[0])` |
| **Gambar lama** (dari server/database) | `STORAGE_URL + path` | `preview = STORAGE_URL + '/' + data.gambar` |

### Alur lengkapnya:

```
User buka halaman Edit
  → onMounted fetch data dari API
  → Dapat path gambar lama (misal: "produk/abc.jpg")
  → preview = STORAGE_URL + "/produk/abc.jpg"      ← tampil gambar lama
  → oldImage = sama (simpan cadangan)

User klik input file → pilih gambar baru
  → onFileChange(e)
  → form.gambar = file object
  → preview = URL.createObjectURL(file)             ← tampil gambar baru (lokal)

User klik input file → batal (cancel)
  → form.gambar = null
  → preview = oldImage                              ← balik ke gambar lama
```

---

##  Alur Data Lengkap (Vue vs Laravel)

```
┌─────────── Vue 3 ──────────────┐    ┌────────── Laravel ───────────┐
│                                │    │                              │
│  Router (router/index.js)      │ ≈  │  routes/api.php              │
│         ↓                      │    │         ↓                    │
│  View (*.vue)                  │ ≈  │  Blade (*.blade.php)         │
│    ↕ import & destructure      │    │    ↕ @extends / @section     │
│  Util (*.util.js)              │ ≈  │  Controller (*.php)          │
│    ↕ panggil composable        │    │    ↕ panggil Service/Model   │
│  Composable (use*.js)          │ ≈  │  Service + Model             │
│    ↕ panggil api               │    │    ↕ Eloquent query          │
│  Api (*.api.js)                │ ≈  │  routes/api.php (endpoint)   │
│         ↓                      │    │         ↓                    │
│     Axios HTTP Request ────────┼───→│     Laravel Backend          │
└────────────────────────────────┘    └──────────────────────────────┘
```

---

##  Quick Reference — Kapan Pakai Apa

| Mau ngapain? | Taruh di mana? |
|---|---|
| Tambah endpoint baru | `src/Api/namaFitur.api.js` |
| Tambah logic fetch/CRUD + state global | `src/Composables/Master/useNamaFitur.js` |
| Bikin logic form untuk 1 halaman | `src/Pages/<Role>/Crud/<Fitur>/create.util.js` |
| Bikin tampilan HTML | `src/Views/<Role>/nama-halaman.vue` |
| Tambah helper format (rupiah, tanggal) | `src/Format/format.js` |
| Handle login/register/logout | `src/Composables/Auth/useAuth.js` |

---

> **Ingat:** Kalau bingung logic taruh di mana, tanya dirimu:
> *"Di Laravel, ini kerjaan Controller, Service, atau Blade?"*
> Jawabannya langsung menentukan file mana yang harus kamu buka.
