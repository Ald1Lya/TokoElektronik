<script setup>
import { RouterLink, RouterView } from 'vue-router'
import FooterView from '../Footer/FooterView.vue';
import { useAuth } from '../../Composables/Auth/useAuth'

const { isLoggedIn, userName, logout } = useAuth()

function refreshAos() {
  window.AOS?.refreshHard()
}
</script>

<template>
  <div class="min-h-screen flex flex-col bg-white text-gray-800">
    <!-- NAVBAR -->
    <nav class="fixed top-0 inset-x-0 z-50 bg-white/80 backdrop-blur-md shadow-sm py-4 animate-navfade">
      <div class="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <!-- Logo -->
        <RouterLink :to="{ name: 'user.home' }" class="font-bold text-blue-600 text-lg">
          Gadget<span class="text-gray-800">Bekas</span>
        </RouterLink>

        <!-- Menu Tengah -->
        <ul class="hidden md:flex gap-8 text-sm font-medium">
          <li>
            <RouterLink :to="{ name: 'user.home' }" class="nav">Beranda</RouterLink>
          </li>
          <li>
            <RouterLink :to="{ name: 'user.katalog' }" class="nav">Katalog</RouterLink>
          </li>

          <li> <!--ATAU menggunakan path khusus ROute bukan pindah halaman tapi pake # -->
          <router-link :to="{ path: 'user.home', hash: '#tentang' }" class="nav">Tentang Kami</router-link>
          </li>

        </ul>

        <!-- Kanan -->
        <div class="flex items-center gap-4">
          <span v-if="isLoggedIn" class="hidden text-sm font-medium text-gray-700 sm:block">
            Halo, {{ userName }}
          </span>
          <RouterLink
            v-if="!isLoggedIn"
            :to="{ name: 'auth.login' }"
            class="text-sm font-medium text-gray-700 hover:text-blue-600 transition"
          >
            Login
          </RouterLink>
          <RouterLink
            v-if="isLoggedIn"
            :to="{ name: 'user.pemesanan' }"
            class="bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Pemesanan
          </RouterLink>
          <button
            v-if="isLoggedIn"
            type="button"
            class="text-sm font-medium text-gray-700 hover:text-red-600 transition"
            @click="logout"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>

    <!-- KONTEN DINAMIS -->
    <main class="flex-1">
      <RouterView v-slot="{ Component }">
        <Transition name="page-fade" mode="out-in" @after-enter="refreshAos">
          <component :is="Component" />
        </Transition>
      </RouterView>
    </main>

    <!-- FOOTER -->
    <FooterView />


  </div>
</template>

<style scoped>
.nav {
  position: relative;
  color: #374151;
  transition: color 0.2s;
}
.nav:hover {
  color: #2563eb;
}
.nav::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: -4px;
  width: 0;
  height: 2px;
  background: #2563eb;
  transition: width 0.25s;
}
.nav:hover::after {
  width: 100%;
}

.drop {
  display: block;
  padding: 6px 14px;
  font-size: 13px;
  color: #374151;
}
.drop:hover {
  background: #eff6ff;
  color: #2563eb;
}

.group:hover .dropdown {
  opacity: 1;
  visibility: visible;
}

@supports (animation-timeline: scroll()) {
  .animate-navfade {
    animation: navfade linear both;
    animation-timeline: scroll();
    animation-range: 0 120px;
  }
  @keyframes navfade {
    from {
      background: rgba(255, 255, 255, 1);
      box-shadow: none;
    }
    to {
      background: rgba(255, 255, 255, 0.6);
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
    }
  }
}

.page-fade-enter-active,
.page-fade-leave-active {
  transition: opacity 0.28s ease, transform 0.28s ease;
}
.page-fade-enter-from {
  opacity: 0;
  transform: translateY(10px);
}
.page-fade-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
</style>