<template>
   <main class="flex-1 space-y-6 p-4 sm:p-6 lg:p-8">
        <!-- Stat cards -->
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div class="rounded-xl border border-slate-200 bg-white p-5">
            <p class="text-sm text-slate-500">Total Produk Terjual</p>
            <p class="mt-2 text-3xl font-bold text-slate-900">1.284</p>
            <p class="mt-1 text-xs text-emerald-600">+12% dari bulan lalu</p>
          </div>
          <div class="rounded-xl border border-slate-200 bg-white p-5">
            <p class="text-sm text-slate-500">Produk Terlaris</p>
            <p class="mt-2 text-3xl font-bold text-slate-900">Smartphone</p>
            <p class="mt-1 text-xs text-slate-500">320 unit terjual</p>
          </div>
          <div class="rounded-xl border border-slate-200 bg-white p-5">
            <p class="text-sm text-slate-500">User Pembeli Terbanyak</p>
            <p class="mt-2 text-3xl font-bold text-slate-900">Budi S.</p>
            <p class="mt-1 text-xs text-slate-500">48 transaksi</p>
          </div>
        </div>

        <!-- Tabel Produk Terjual Terbanyak -->
        <!-- <section class="rounded-xl border border-slate-200 bg-white">
          <div class="border-b border-slate-200 px-5 py-4">
            <h2 class="text-base font-semibold text-slate-800">Produk Terjual Terbanyak</h2>
            <p class="text-sm text-slate-500">Berdasarkan jumlah unit terjual</p>
          </div>
          <div class="overflow-x-auto">
            <table class="min-w-full text-left text-sm">
              <thead class="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-400">
                <tr>
                  <th class="px-5 py-3 font-medium">Produk</th>
                  <th class="px-5 py-3 font-medium">Kategori</th>
                  <th class="px-5 py-3 font-medium">Terjual</th>
                  <th class="px-5 py-3 font-medium">Pendapatan</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                <tr>
                  <td class="px-5 py-3 font-medium text-slate-800">iPhone 15 Pro</td>
                  <td class="px-5 py-3 text-slate-600">Smartphone</td>
                  <td class="px-5 py-3 text-slate-600">124 unit</td>
                  <td class="px-5 py-3 text-slate-600">Rp 2.480.000.000</td>
                </tr>
                <tr>
                  <td class="px-5 py-3 font-medium text-slate-800">Samsung Galaxy S24</td>
                  <td class="px-5 py-3 text-slate-600">Smartphone</td>
                  <td class="px-5 py-3 text-slate-600">98 unit</td>
                  <td class="px-5 py-3 text-slate-600">Rp 1.470.000.000</td>
                </tr>
                <tr>
                  <td class="px-5 py-3 font-medium text-slate-800">MacBook Air M3</td>
                  <td class="px-5 py-3 text-slate-600">Laptop</td>
                  <td class="px-5 py-3 text-slate-600">76 unit</td>
                  <td class="px-5 py-3 text-slate-600">Rp 1.520.000.000</td>
                </tr>
                <tr>
                  <td class="px-5 py-3 font-medium text-slate-800">Sony WH-1000XM5</td>
                  <td class="px-5 py-3 text-slate-600">Audio</td>
                  <td class="px-5 py-3 text-slate-600">65 unit</td>
                  <td class="px-5 py-3 text-slate-600">Rp 325.000.000</td>
                </tr>
                <tr>
                  <td class="px-5 py-3 font-medium text-slate-800">LG Smart TV 55"</td>
                  <td class="px-5 py-3 text-slate-600">TV</td>
                  <td class="px-5 py-3 text-slate-600">52 unit</td>
                  <td class="px-5 py-3 text-slate-600">Rp 416.000.000</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section> -->

        <!-- Tabel User Pembeli Terbanyak -->
        <!-- <section class="rounded-xl border border-slate-200 bg-white">
          <div class="border-b border-slate-200 px-5 py-4">
            <h2 class="text-base font-semibold text-slate-800">User Pembeli Terbanyak</h2>
            <p class="text-sm text-slate-500">Berdasarkan jumlah transaksi</p>
          </div>
          <div class="overflow-x-auto">
            <table class="min-w-full text-left text-sm">
              <thead class="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-400">
                <tr>
                  <th class="px-5 py-3 font-medium">User</th>
                  <th class="px-5 py-3 font-medium">Email</th>
                  <th class="px-5 py-3 font-medium">Transaksi</th>
                  <th class="px-5 py-3 font-medium">Total Belanja</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                <tr>
                  <td class="px-5 py-3 font-medium text-slate-800">Budi Santoso</td>
                  <td class="px-5 py-3 text-slate-600">budi@mail.com</td>
                  <td class="px-5 py-3 text-slate-600">48</td>
                  <td class="px-5 py-3 text-slate-600">Rp 12.400.000</td>
                </tr>
                <tr>
                  <td class="px-5 py-3 font-medium text-slate-800">Siti Aminah</td>
                  <td class="px-5 py-3 text-slate-600">siti@mail.com</td>
                  <td class="px-5 py-3 text-slate-600">39</td>
                  <td class="px-5 py-3 text-slate-600">Rp 9.800.000</td>
                </tr>
                <tr>
                  <td class="px-5 py-3 font-medium text-slate-800">Agus Wijaya</td>
                  <td class="px-5 py-3 text-slate-600">agus@mail.com</td>
                  <td class="px-5 py-3 text-slate-600">31</td>
                  <td class="px-5 py-3 text-slate-600">Rp 7.250.000</td>
                </tr>
                <tr>
                  <td class="px-5 py-3 font-medium text-slate-800">Dewi Lestari</td>
                  <td class="px-5 py-3 text-slate-600">dewi@mail.com</td>
                  <td class="px-5 py-3 text-slate-600">27</td>
                  <td class="px-5 py-3 text-slate-600">Rp 6.100.000</td>
                </tr>
                <tr>
                  <td class="px-5 py-3 font-medium text-slate-800">Rudi Hartono</td>
                  <td class="px-5 py-3 text-slate-600">rudi@mail.com</td>
                  <td class="px-5 py-3 text-slate-600">22</td>
                  <td class="px-5 py-3 text-slate-600">Rp 5.350.000</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section> -->
      </main>
</template>