```vue
<script setup>
import { ref } from 'vue'
import { RouterLink, RouterView } from 'vue-router'
import FooterView from '../Footer/FooterView.vue'
import { useAuth } from '../../Composables/Auth/useAuth'

const { isLoggedIn, userName, logout } = useAuth()

const isMenuOpen = ref(false)

function closeMenu() {
  isMenuOpen.value = false
}

function handleLogout() {
  closeMenu()
  logout()
}

function refreshAos() {
  window.AOS?.refreshHard()
}
</script>

<template>
  <div class="min-h-screen flex flex-col bg-white text-gray-800">

    <!-- NAVBAR -->
    <nav class="fixed top-0 inset-x-0 z-50 bg-white/90 backdrop-blur-md shadow-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6">

        <!-- NAVBAR UTAMA -->
        <div class="h-16 flex items-center justify-between">

          <!-- LOGO -->
          <RouterLink
            :to="{ name: 'user.home' }"
            class="font-bold text-blue-600 text-lg"
            @click="closeMenu"
          >
            Gadget<span class="text-gray-800">Bekas</span>
          </RouterLink>

          <!-- MENU DESKTOP -->
          <ul class="hidden md:flex items-center gap-8 text-sm font-medium">
            <li>
              <RouterLink :to="{ name: 'user.home' }" class="nav">
                Beranda
              </RouterLink>
            </li>

            <li>
              <RouterLink :to="{ name: 'user.katalog' }" class="nav">
                Katalog
              </RouterLink>
            </li>

            <li>
              <RouterLink
                :to="{ name: 'user.home', hash: '#tentang' }"
                class="nav"
              >
                Tentang Kami
              </RouterLink>
            </li>
          </ul>

          <!-- AKSI DESKTOP -->
          <div class="hidden md:flex items-center gap-4">
            <span
              v-if="isLoggedIn"
              class="text-sm font-medium text-gray-700"
            >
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

          <!-- TOMBOL HAMBURGER MOBILE -->
          <button
            type="button"
            class="md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100"
            :aria-expanded="isMenuOpen"
            aria-label="Buka atau tutup menu navigasi"
            @click="isMenuOpen = !isMenuOpen"
          >
            <svg
              v-if="!isMenuOpen"
              xmlns="http://www.w3.org/2000/svg"
              class="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="2"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>

            <svg
              v-else
              xmlns="http://www.w3.org/2000/svg"
              class="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="2"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

        </div>

        <!-- MENU MOBILE -->
        <Transition name="mobile-menu">
          <div
            v-if="isMenuOpen"
            class="md:hidden border-t border-gray-100 py-4"
          >
            <ul class="flex flex-col gap-1 text-sm font-medium">

              <li>
                <RouterLink
                  :to="{ name: 'user.home' }"
                  class="mobile-nav"
                  @click="closeMenu"
                >
                  Beranda
                </RouterLink>
              </li>

              <li>
                <RouterLink
                  :to="{ name: 'user.katalog' }"
                  class="mobile-nav"
                  @click="closeMenu"
                >
                  Katalog
                </RouterLink>
              </li>

              <li>
                <RouterLink
                  :to="{ name: 'user.home', hash: '#tentang' }"
                  class="mobile-nav"
                  @click="closeMenu"
                >
                  Tentang Kami
                </RouterLink>
              </li>

              <li v-if="isLoggedIn">
                <RouterLink
                  :to="{ name: 'user.pemesanan' }"
                  class="mobile-nav text-blue-600"
                  @click="closeMenu"
                >
                  Pemesanan
                </RouterLink>
              </li>

              <li v-if="!isLoggedIn">
                <RouterLink
                  :to="{ name: 'auth.login' }"
                  class="mobile-nav"
                  @click="closeMenu"
                >
                  Login
                </RouterLink>
              </li>

              <li v-if="isLoggedIn">
                <div class="px-4 py-2 text-gray-500">
                  Halo, {{ userName }}
                </div>
              </li>

              <li v-if="isLoggedIn">
                <button
                  type="button"
                  class="mobile-nav w-full text-left text-red-600"
                  @click="handleLogout"
                >
                  Logout
                </button>
              </li>

            </ul>
          </div>
        </Transition>

      </div>
    </nav>

    <!-- KONTEN DINAMIS -->
    <main class="flex-1 pt-16">
      <RouterView v-slot="{ Component }">
        <Transition
          name="page-fade"
          mode="out-in"
          @after-enter="refreshAos"
        >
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

.mobile-nav {
  display: block;
  padding: 12px 16px;
  color: #374151;
  transition: background 0.2s, color 0.2s;
}

.mobile-nav:hover {
  background: #eff6ff;
  color: #2563eb;
}

/* Animasi menu mobile */
.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.mobile-menu-enter-from,
.mobile-menu-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

/* Animasi perpindahan halaman */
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
```