import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior() {
    return { top: 0, behavior: 'smooth' }
  },
  routes: [
    // 1. GROUP USER / HALAMAN DEPAN
    {
      path: '/',
      component: () => import('../components/layout/UserLayout.vue'),
      children: [
        {
          path: '',
          name: 'user.home',
          component: () => import('../views/user/dashboard-user.vue'),
        },
        {
          path: '/katalog',
          name: 'user.katalog',
          component: () => import('../views/user/dashboard-katalog.vue'),
        },

      ]
    },


    
    // 2. GROUP AUTH (Hanya untuk yang BELUM login)
    {
      path: '/login',
      name: 'auth.login',
      component: () => import('../views/auth/login.vue'),
      meta: { guestOnly: true }
    },
    {
      path: '/register',
      name: 'auth.register',
      component: () => import('../views/auth/register.vue'),
      meta: { guestOnly: true }
    },





    // 3. GROUP ADMIN (Wajib login & role admin)
    {
      path: '/admin',
      redirect: '/admin/dashboard', 
      component: () => import('../components/layout/AdminLayout.vue'),
      meta: { requiresAuth: true, role: 'admin' }, // Berlaku untuk semua children di bawahnya
      children: [
        {
          path: 'dashboard',
          name: 'admin.dashboard',
          component: () => import('../views/admin/dashboard-admin.vue'),
        },

        // URL UNTUK KATEGORI
        {
          path: 'kategori',
          name: 'admin.kategori',
          component: ()=> import('../views/admin/kategori-admin.vue'),
        },
        {
          path: 'kategori/create',
          name: 'admin.create.kategori',
          component: ()=> import('../views/admin/crud/kategori/create.vue'),
        },
        {
          path: 'kategori/edit',
          name: 'admin.edit.kategori',
          component: ()=> import('../views/admin/crud/kategori/edit.vue'),
        },

        // Url untuk Produk
        {
          path: 'produk',
          name: 'admin.produk',
          component: ()=> import('../views/admin/produk-admin.vue'),
        },
        {
          path: 'produk/create',
          name: 'admin.create.produk',
          component: ()=> import('../views/admin/crud/produk/create.vue'),
        },
        {
          path: 'produk/edit',
          name: 'admin.edit.produk',
          component: ()=> import('../views/admin/crud/produk/edit.vue'),
        },


        // URL untuk Brand
        {
          path: 'brand',
          name: 'admin.brand',
          component: ()=> import('../views/admin/brand-admin.vue'),
        },
        {
          path: 'brand/create',
          name: 'admin.create.brand',
          component: ()=> import('../views/admin/crud/brand/create.vue'),
        },
        {
          path: 'brand/edit',
          name: 'admin.edit.brand',
          component: ()=> import('../views/admin/crud/brand/edit.vue'),
        },
        
        
        // URL untuk Laporan
        {
          path: 'laporan',
          name: 'admin.laporan',
          component: ()=> import('../views/admin/laporan-admin.vue'),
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
