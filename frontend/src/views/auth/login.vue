

<template>
  <!-- Background full screen -->
  <div data-aos="fade-down"  class="fixed inset-0 -z-10">
    <img 
      src="https://images.unsplash.com/photo-1550009158-9ebf69173e03?q=80&w=1920&auto=format&fit=crop"
      alt="Toko Elektronik"
      class="h-full w-full object-cover"
    />
    <div   class="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/70 to-slate-950/50" />
  </div>

  <div class="flex min-h-screen">
    <div class="grid w-full grid-cols-1 items-center gap-10 px-6 py-10 sm:px-10 lg:grid-cols-2 lg:gap-16 lg:px-16 xl:px-24">

      <!-- KIRI: Branding -->
      <section data-aos="zoom-in-right" data-aos-delay="120" class="text-white">
        <span class="text-lg font-bold tracking-tight sm:text-xl">ElectroStore</span>

        <h1 class="mt-6 mb-4 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl xl:text-6xl">
          Welcome<br />Back
        </h1>
        <p class="max-w-md text-sm leading-relaxed text-slate-300 sm:text-base">
          Solusi elektronik terpercaya Anda. Temukan berbagai produk elektronik
          berkualitas dengan harga terbaik, dari smartphone hingga peralatan
          rumah tangga.
        </p>
      </section>

      <!-- KANAN: Form Login -->
      <section data-aos="zoom-in-left" data-aos-delay="120" class="w-full lg:justify-self-end lg:max-w-md">
        <h2 class="mb-6 text-2xl font-bold text-white sm:text-3xl">Sign in</h2>

        <form class="space-y-4" @submit.prevent="login(form)">
          <!-- Email -->
          <div>
            <label for="email" class="mb-1.5 block text-sm font-medium text-white/90">
              Email address
            </label>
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
            <label for="password" class="mb-1.5 block text-sm font-medium text-white/90">
              Password
            </label>
            <div class="relative">
              <input
                id="password"
                v-model="form.password"
                :type="passwordInputType"
                placeholder="Masukkan password"
                required
                class="w-full rounded-md border border-white/20 bg-white/95 px-4 py-3 pr-12 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/40"
              />
              <button
                type="button"
                @click="togglePassword"
                class="absolute inset-y-0 right-0 px-3 text-xs font-medium text-slate-500 hover:text-slate-800"
              >
                {{ showPassword ? 'Sembunyikan' : 'Lihat' }}
              </button>
            </div>
          </div>

          <!-- Remember -->
          <label class="flex items-center gap-2 text-sm text-white/80">
            <input
              v-model="form.remember"
              type="checkbox"
              class="h-4 w-4 rounded border-white/30 bg-transparent accent-blue-600"
            />
            Remember Me
          </label>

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
            {{ isLoading ? 'Memproses...' : 'Sign in now' }}
          </button>
        </form>

        <p class="mt-4 text-sm text-white/70">
          Belum punya akun?
          <RouterLink
            :to="{ name: 'auth.register' }"
            class="font-semibold text-blue-300 transition hover:text-blue-200"
          >
            Daftar sekarang
          </RouterLink>
        </p>
      </section>

    </div>
  </div>
</template>



<script setup>
import { ref, reactive, computed } from 'vue'
import { useAuth } from '../../composables/Auth/useAuth'

const { isLoading, errorMessage, login } = useAuth()

const showPassword = ref(false)
const form = reactive({ email: '', password: '', remember: false })
const passwordInputType = computed(() => (showPassword.value ? 'text' : 'password'))
const togglePassword = () => (showPassword.value = !showPassword.value)
</script>