# Vue 3 + Vite

This template should help get you started developing with Vue 3 in Vite. The template uses Vue 3 `<script setup>` SFCs, check out the [script setup docs](https://v3.vuejs.org/api/sfc-script-setup.html#sfc-script-setup) to learn more.

Learn more about IDE Support for Vue in the [Vue Docs Scaling up Guide](https://vuejs.org/guide/scaling-up/tooling.html#ide-support).


src/
├── api/                         <-- 1. KONEKSI KE LARAVEL (Sekali setting)
│   ├── axios.js                 <-- BaseURL Laravel & Otomatis kirim Token Login
│   ├── auth.api.js              <-- Endpoint /login, /register, /logout
│   ├── kelas.api.js             <-- Endpoint CRUD /kelas
│   ├── guru.api.js              <-- Endpoint CRUD /guru
│   └── siswa.api.js             <-- Endpoint CRUD /siswa (atau mahasiswa)
│
├── composables/                 <-- 2. OTAK DINAMIS (Tempat utama ngoding logika)
│   ├── useAuth.js               <-- Logika login, simpan token, cek user, logout
│   ├── useKelas.js              <-- Logika CRUD Kelas (Get, Store, Update, Delete)
│   ├── useGuru.js               <-- Logika CRUD Guru
│   └── useSiswa.js              <-- Logika CRUD Siswa
│
├── layouts/                     <-- 3. PEMISAH KERANGKA HALAMAN (Kunci beda tampilan!)
│   ├── AuthLayout.vue           <-- Kerangka polos (Kotak di tengah layar utk Login/Reg)
│   └── DashboardLayout.vue      <-- Kerangka admin (Sidebar kiri, Navbar atas, Konten kanan)
│
├── static/                      <-- 4. DATA & ASET STATIS
│   ├── menuSidebar.js           <-- Daftar menu sidebar (Dashboard, Kelas, Guru, Siswa)
│   └── assets/                  <-- Logo sekolah, gambar default, CSS
│
├── components/                  <-- 5. POTONGAN UI KECIL (Reusable)
│   ├── Sidebar.vue              <-- Menu samping kiri
│   ├── Navbar.vue               <-- Header atas (Nama user login & tombol logout)
│   └── BaseModal.vue            <-- Template popup modal untuk form tambah/edit
│
├── views/                       <-- 6. HALAMAN MURNI HTML (Dikelompokkan per folder)
│   ├── auth/
│   │   ├── LoginView.vue        <-- Tampilan form login
│   │   └── RegisterView.vue     <-- Tampilan form register
│   └── dashboard/
│       ├── DashboardHome.vue    <-- Statistik jumlah siswa, guru, kelas
│       ├── KelasView.vue        <-- Halaman tabel & form CRUD Kelas
│       ├── GuruView.vue         <-- Halaman tabel & form CRUD Guru
│       └── SiswaView.vue        <-- Halaman tabel & form CRUD Siswa
│
└── router/                      <-- 7. PENGATUR URL & SATPAM LOGIN (Route Guard)
    └── index.js                 <-- Atur mana halaman publik & mana yang wajib login
