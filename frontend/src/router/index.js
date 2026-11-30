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
          component: () => import('../Views/User/dashboard-user.vue'),
        },
        {
          path: '/katalog',
          name: 'user.katalog',
          component: () => import('../Views/User/dashboard-katalog.vue'),
        },
        // menggunakan Login User
        {
          path: '/pemesanan/create',
          name: 'user.create.pemesanan',
          component: () => import('../Views/User/Crud/Pemesanan/create.vue'),
          meta: { requiresAuth: true },
        },
        {
          path: '/pemesanan',
          name: 'user.pemesanan',
          component: () => import('../Views/User/dashboard-pemesanan.vue'),
          meta: { requiresAuth: true },
        },

      ]
    },


    
    // 2. GROUP AUTH (Hanya untuk yang BELUM login)
    {
      path: '/login',
      name: 'auth.login',
      component: () => import('../Views/Auth/login.vue'),
      meta: { guestOnly: true }
    },
    {
      path: '/register',
      name: 'auth.register',
      component: () => import('../Views/Auth/register.vue'),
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
          component: () => import('../Views/Admin/dashboard-admin.vue'),
        },

        // URL UNTUK KATEGORI
        {
          path: 'kategori',
          name: 'admin.kategori',
          component: ()=> import('../Views/Admin/kategori-admin.vue'),
        },
        {
          path: 'kategori/create',
          name: 'admin.create.kategori',
          component: ()=> import('../Views/Admin/Crud/Kategori/create.vue'),
        },
        {
          path: 'kategori/edit',
          name: 'admin.edit.kategori',
          component: ()=> import('../Views/Admin/Crud/Kategori/edit.vue'),
        },

        // Url untuk Produk
        {
          path: 'produk',
          name: 'admin.produk',
          component: ()=> import('../Views/Admin/produk-admin.vue'),
        },
        {
          path: 'produk/create',
          name: 'admin.create.produk',
          component: ()=> import('../Views/Admin/Crud/Produk/create.vue'),
        },
        {
          path: 'produk/edit',
          name: 'admin.edit.produk',
          component: ()=> import('../Views/Admin/Crud/Produk/edit.vue'),
        },


        // URL untuk Brand
        {
          path: 'brand',
          name: 'admin.brand',
          component: ()=> import('../Views/Admin/brand-admin.vue'),
        },
        {
          path: 'brand/create',
          name: 'admin.create.brand',
          component: ()=> import('../Views/Admin/Crud/Brand/create.vue'),
        },
        {
          path: 'brand/edit',
          name: 'admin.edit.brand',
          component: ()=> import('../Views/Admin/Crud/Brand/edit.vue'),
        },
        
        
        // URL untuk Laporan
        {
          path: 'laporan',
          name: 'admin.laporan',
          component: ()=> import('../Views/Admin/laporan-admin.vue'),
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
