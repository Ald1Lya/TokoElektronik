<template>
  <!-- Background full screen -->
  <div data-aos="fade-up" class="fixed inset-0 -z-10">
    <img
      src="https://images.unsplash.com/photo-1550009158-9ebf69173e03?q=80&w=1920&auto=format&fit=crop"
      alt="Toko Elektronik"
      class="h-full w-full object-cover"
    />
    <div class="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/70 to-slate-950/50" />
  </div>

  <div class="flex min-h-screen">
    <div class="grid w-full grid-cols-1 items-center gap-10 px-6 py-10 sm:px-10 lg:grid-cols-2 lg:gap-16 lg:px-16 xl:px-24">

      <!-- KIRI: Branding -->
      <section data-aos="zoom-in-left" data-aos-delay="120" class="text-white">
        <span class="text-lg font-bold tracking-tight sm:text-xl">ElectroStore</span>

        <h1 class="mt-6 mb-4 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl xl:text-6xl">
          Join Us<br />Today
        </h1>
        <p class="max-w-md text-sm leading-relaxed text-slate-300 sm:text-base">
          Buat akun untuk mulai berbelanja produk elektronik berkualitas
          dengan harga terbaik. Daftar sebagai user untuk berbelanja, atau
          sebagai admin untuk mengelola toko.
        </p>
      </section>

      <!-- KANAN: Form Register -->
      <section data-aos="zoom-in-right" data-aos-delay="120" class="w-full lg:max-w-md lg:justify-self-end">
        <h2 class="mb-6 text-2xl font-bold text-white sm:text-3xl">Register Akun</h2>

        <form class="space-y-4" @submit.prevent="register(form)">
          <!-- Nama -->
          <div>
            <label for="name" class="mb-1.5 block text-sm font-medium text-white/90">Nama Lengkap</label>
            <input
              id="name"
              v-model="form.name"
              type="text"
              placeholder="Nama Anda"
              required
              class="w-full rounded-md border border-white/20 bg-white/95 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/40"
            />
          </div>

          <!-- Email -->
          <div>
            <label for="email" class="mb-1.5 block text-sm font-medium text-white/90">Email address</label>
            <input
              id="email"
              v-model="form.email"
              type="email"
              placeholder="nama@email.com"
              required
              class="w-full rounded-md border border-white/20 bg-white/95 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/40"
            />
          </div>

          <!-- Password -->
          <div>
            <label for="password" class="mb-1.5 block text-sm font-medium text-white/90">Password</label>
            <input
              id="password"
              v-model="form.password"
              type="password"
              placeholder="Masukkan password"
              required
              class="w-full rounded-md border border-white/20 bg-white/95 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/40"
            />
          </div>

          <!-- Konfirmasi Password -->
          <div>
            <label for="password_confirmation" class="mb-1.5 block text-sm font-medium text-white/90">Konfirmasi Password</label>
            <input
              id="password_confirmation"
              v-model="form.password_confirmation"
              type="password"
              placeholder="Ulangi password"
              required
              class="w-full rounded-md border border-white/20 bg-white/95 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/40"
            />
          </div>

              <!-- Role: otomatis hilang seluruh bloknya jika admin pertama sudah ada -->
          <div v-if="!hasAdmin">
            <span class="mb-2 block text-sm font-medium text-white/90">Daftar Sebagai</span>
            <div class="grid grid-cols-2 gap-3">
              <label
                v-for="role in roles"
                :key="role.value"
                :class="[
                  'flex cursor-pointer items-center justify-center gap-2 rounded-md border px-4 py-3 text-sm font-medium transition',
                  form.role === role.value
                    ? 'border-blue-500 bg-blue-600 text-white'
                    : 'border-white/20 bg-white/5 text-white/80 hover:border-white/40 hover:bg-white/10'
                ]"
              >
                <input v-model="form.role" type="radio" name="role" :value="role.value" class="sr-only" />
                {{ role.label }}
              </label>
            </div>
          </div>


          <!-- Error message -->
          <p v-if="errorMessage" class="rounded-md border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-300">
            {{ errorMessage }}
          </p>

          <!-- Submit -->
          <button
            type="submit"
            :disabled="isLoading"
            class="w-full rounded-md bg-blue-600 py-3 text-sm font-semibold text-white transition hover:bg-blue-500 active:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {{ isLoading ? 'Memproses...' : 'Daftar Sekarang' }}
          </button>
        </form>

        <p class="mt-6 text-sm text-white/70">
          Sudah punya akun?
          <RouterLink :to="{ name: 'auth.login' }" class="font-semibold text-blue-300 transition hover:text-blue-200">
            Masuk di sini
          </RouterLink>
        </p>
      </section>

    </div>
  </div>
</template>


<script setup>
import { reactive, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { useAuth } from '../../composables/Auth/useAuth'

const { isLoading, errorMessage, hasAdmin, checkAdminStatus, register } = useAuth()

const roles = [
  { label: 'Admin', value: 'admin' },
  { label: 'User', value: 'user' },
]

const form = reactive({
  name: '',
  email: '',
  password: '',
  password_confirmation: '',
  role: 'admin', // default admin jika belum ada admin
})

onMounted(async () => {
  await checkAdminStatus()
  form.role = hasAdmin.value ? 'user' : 'admin'
})
</script>