<script setup>
import { ref, watch } from 'vue'
import { RouterView, RouterLink, useRoute } from 'vue-router'
import { useAuth } from '../../Composables/Auth/useAuth'

const { userName, logout } = useAuth()
const sidebarOpen = ref(false)
const route = useRoute()

// Tutup sidebar otomatis setelah pindah halaman (mobile)
watch(() => route.fullPath, () => {
  sidebarOpen.value = false
})
</script>

<template>
  <div class="flex h-screen overflow-hidden bg-slate-50">
    <!-- OVERLAY MOBILE -->
    <div
      v-if="sidebarOpen"
      class="fixed inset-0 z-20 bg-slate-950/50 lg:hidden"
      @click="sidebarOpen = false"
    />

    <!-- SIDEBAR -->
    <aside
      :class="[
        'fixed inset-y-0 left-0 z-30 flex w-60 flex-col bg-slate-900 text-slate-400 transition-transform duration-300 lg:static lg:translate-x-0',
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      ]"
    >
      <div class="flex h-16 shrink-0 items-center justify-between border-b border-white/10 px-6">
        <span class="text-lg font-bold tracking-tight text-white">ElectroStore</span>
        <!-- Tombol tutup (mobile) -->
        <button
          type="button"
          class="text-slate-400 transition hover:text-white lg:hidden"
          @click="sidebarOpen = false"
          aria-label="Tutup menu"
        >
          ✕
        </button>
      </div>

      <nav class="flex-1 space-y-0.5 overflow-y-auto p-3">
        <p class="px-3 pb-2 pt-4 text-[11px] font-semibold uppercase tracking-wider text-slate-600">Menu</p>

        <RouterLink
          :to="{ name: 'admin.dashboard' }"
          class="block rounded-lg px-3 py-2.5 text-sm font-medium transition hover:bg-white/5 hover:text-white"
          active-class="bg-blue-600 text-white hover:bg-blue-500"
        >
          Dashboard
        </RouterLink>

        <RouterLink
          :to="{ name: 'admin.kategori' }"
          class="block rounded-lg px-3 py-2.5 text-sm font-medium transition hover:bg-white/5 hover:text-white"
          active-class="bg-blue-600 text-white hover:bg-blue-500"
        >
          Kategori
        </RouterLink>


        <RouterLink
          :to="{ name: 'admin.pemesanan' }"
          class="block rounded-lg px-3 py-2.5 text-sm font-medium transition hover:bg-white/5 hover:text-white"
          active-class="bg-blue-600 text-white hover:bg-blue-500"
        >
          Pemesanan
        </RouterLink>

        <RouterLink
          :to="{ name: 'admin.laporan' }"
          class="block rounded-lg px-3 py-2.5 text-sm font-medium transition hover:bg-white/5 hover:text-white"
          active-class="bg-blue-600 text-white hover:bg-blue-500"
        >
          Laporan
        </RouterLink>

        <RouterLink
          :to="{ name: 'admin.produk' }"
          class="block rounded-lg px-3 py-2.5 text-sm font-medium transition hover:bg-white/5 hover:text-white"
          active-class="bg-blue-600 text-white hover:bg-blue-500"
        >
          Produk
        </RouterLink>
        
        <RouterLink
          :to="{ name: 'admin.brand' }"
          class="block rounded-lg px-3 py-2.5 text-sm font-medium transition hover:bg-white/5 hover:text-white"
          active-class="bg-blue-600 text-white hover:bg-blue-500"
        >
          Brand
        </RouterLink>

      </nav>
    </aside>

    <!-- MAIN -->
    <div class="flex min-w-0 flex-1 flex-col">
      <!-- TOPBAR -->
      <header class="flex h-16 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6">
        <div class="flex items-center gap-3">
          <!-- Tombol hamburger (mobile) -->
          <button
            type="button"
            class="rounded-lg p-1.5 text-slate-600 transition hover:bg-slate-100 lg:hidden"
            @click="sidebarOpen = true"
            aria-label="Buka menu"
          >
            <svg class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <h1 class="text-lg font-semibold text-slate-800 sm:text-xl">Dashboard</h1>
        </div>

        <div class="flex items-center gap-3">
          <span class="hidden text-sm text-slate-500 sm:block">Halo, {{ userName }}</span>
          <button
            type="button"
            class="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-red-600"
            @click="logout"
          >
            Logout
          </button>
          <div class="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">
            A
          </div>
        </div>
      </header>

      <!-- AREA SCROLL KONTEN -->
      <main class="flex-1 overflow-y-auto p-4 sm:p-6">
        <RouterView />
      </main>
    </div>
  </div>
</template>