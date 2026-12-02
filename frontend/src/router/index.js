import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),


  // SIntak untuk nge scroll doang biar smooth ga patah
  scrollBehavior(to, from, savedPosition) {
    // 1. Jika user menekan tombol Back/Forward browser, kembalikan ke posisi terakhir
    if (savedPosition) {
      return savedPosition
    }
    
    // 2. Jika URL memiliki hash (misal: /#tentang), scroll ke elemen tersebut
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth',
        // top: 80, // <-- Aktifkan baris ini jika bagian #tentang tertutup navbar fixed
      }
    }

    // 3. Jika pindah halaman biasa, scroll ke paling atas
    return { top: 0, behavior: 'smooth' }
  },


  routes: [
    // 1. GROUP USER / HALAMAN DEPAN Public Tanpa Login Ataupin Role Login
    {
      path: '/',
      component: () => import('../Components/Layout/UserLayout.vue'),
      children: [
        {
          path: '',
          name: 'user.home',
          component: () => import('../Views/User/Beranda/index.vue'),
        },
        {
          path: '/katalog',
          name: 'user.katalog',
          component: () => import('../Views/User/Katalog/index.vue'),
        },
        // menggunakan Login User pake requireAuth:true doang karena defaulth register lagnsung ke user 
        {
          path: '/pemesanan/create',
          name: 'user.create.pemesanan',
          component: () => import('../Views/User/Pemesanan/create.vue'),
          meta: { requiresAuth: true },
        },
        {
          path: '/pemesanan',
          name: 'user.pemesanan',
          component: () => import('../Views/User/Pemesanan/index.vue'),
          meta: { requiresAuth: true },
        },

      ]
    },


    
    // 2. GROUP AUTH (Hanya untuk yang BELUM login)
    {
      path: '/login',
      name: 'auth.login',
      component: () => import('../Views/Auth/Login/index.vue'),
      meta: { guestOnly: true }
    },
    {
      path: '/register',
      name: 'auth.register',
      component: () => import('../Views/Auth/Register/index.vue'),
      meta: { guestOnly: true }
    },





    // 3. GROUP ADMIN (Wajib login & role admin)
    {
      path: '/admin',
      redirect: '/admin/dashboard', 
      component: () => import('../Components/Layout/AdminLayout.vue'),
      meta: { requiresAuth: true, role: 'admin' }, // Berlaku untuk semua children di bawahnya
      children: [
        {
          path: 'dashboard',
          name: 'admin.dashboard',
          component: () => import('../Views/Admin/Beranda/index.vue'),
        },

        // URL UNTUK KATEGORI
        {
          path: 'kategori',
          name: 'admin.kategori',
          component: ()=> import('../Views/Admin/Kategori/index.vue'),
        },
        {
          path: 'kategori/create',
          name: 'admin.create.kategori',
          component: ()=> import('../Views/Admin/Kategori/create.vue'),
        },
        {
          path: 'kategori/edit',
          name: 'admin.edit.kategori',
          component: ()=> import('../Views/Admin/Kategori/edit.vue'),
        },

        // Url untuk Produk
        {
          path: 'produk',
          name: 'admin.produk',
          component: ()=> import('../Views/Admin/Produk/index.vue'),
        },
        {
          path: 'produk/create',
          name: 'admin.create.produk',
          component: ()=> import('../Views/Admin/Produk/create.vue'),
        },
        {
          path: 'produk/edit',
          name: 'admin.edit.produk',
          component: ()=> import('../Views/Admin/Produk/edit.vue'),
        },


        // URL untuk Brand
        {
          path: 'brand',
          name: 'admin.brand',
          component: ()=> import('../Views/Admin/Brand/index.vue'),
        },
        {
          path: 'brand/create',
          name: 'admin.create.brand',
          component: ()=> import('../Views/Admin/Brand/create.vue'),
        },
        {
          path: 'brand/edit',
          name: 'admin.edit.brand',
          component: ()=> import('../Views/Admin/Brand/edit.vue'),
        },
        
        
        // URL untuk Pemesanan
        {
          path: 'pemesanan',
          name: 'admin.pemesanan',
          component: ()=> import('../Views/Admin/Pemesanan/index.vue'),
        },


        // URL untuk Laporan
        {
          path: 'laporan',
          name: 'admin.laporan',
          component: ()=> import('../Views/Admin/Laporan/index.vue'),
        },


      ]
    },



    // 4. FALLBACK 404 (Kalau URL tidak ditemukan, lempar ke beranda)
    {
      path: '/:pathMatch(.*)*',
      redirect: '/'
    }
  ]
})

export default router
