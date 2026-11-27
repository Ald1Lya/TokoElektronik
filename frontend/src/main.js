import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router' // Otomatis membaca src/router/index.js

const app = createApp(App)

app.use(router)
app.mount('#app')

AOS.init({
  duration: 800,       // durasi animasi (ms)
  easing: 'ease-out-cubic', // easing smooth
  once: false,         // 🔁 animasi ngulang setiap kali scroll masuk/keluar
  mirror: true,        // animasi juga saat scroll ke atas
  offset: 80,          // mulai animasi 80px sebelum elemen terlihat
  delay: 0,
})