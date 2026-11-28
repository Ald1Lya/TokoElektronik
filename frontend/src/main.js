import { createApp, nextTick } from 'vue'
import './style.css'
import App from './App.vue'
import router from './Router' // Otomatis membaca src/router/index.js

const app = createApp(App)

app.use(router)
app.mount('#app')

if (window.AOS) {
  window.AOS.init({
    duration: 800,           // durasi animasi (ms)
    easing: 'ease-out-cubic', // easing smooth
    once: false,             // animasi ngulang setiap kali scroll masuk/keluar
    mirror: true,            // animasi juga saat scroll ke atas
    offset: 80,              // mulai animasi 80px sebelum elemen terlihat
    delay: 0,
  })
}

router.afterEach(async () => {
  await nextTick()
  setTimeout(() => {
    window.AOS?.refreshHard()
  }, 100)
})
