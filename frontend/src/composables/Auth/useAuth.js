import { ref } from 'vue'
import router from '../../Router/index.js'
import { loginApi, registerApi, logoutApi, checkAdminApi } from '../../Api/auth.api.js'

const isLoggedIn = ref(!!localStorage.getItem('token'))

export function useAuth() {
  const isLoading = ref(false)
  const errorMessage = ref('')
  const hasAdmin = ref(true)  //default true agar  dropdown tidak ngedip  muncul sebelum cek API

  function setSessionAndRedirect(token, user) {
    localStorage.setItem('token', token)
    localStorage.setItem('role', user.role)
    localStorage.setItem('user', JSON.stringify(user))
    isLoggedIn.value = true

    if (user.role === 'admin') {
      router.push({ name: 'admin.dashboard' })
    } else {
      router.push({ name: 'user.home' })
    }
  }

  async function checkAdminStatus() {
    try {
      const response = await checkAdminApi()
      hasAdmin.value = response.data.has_admin
    } catch {
      hasAdmin.value = false
    }
  }

  async function login(form) {
    isLoading.value = true
    errorMessage.value = ''
    try {
      const response = await loginApi(form)
      setSessionAndRedirect(response.data.token, response.data.user)
    } catch (error) {
      errorMessage.value = error.response?.data?.message || 'Email atau password salah.'
    } finally {
      isLoading.value = false
    }
  }

  async function register(form) {
    isLoading.value = true
    errorMessage.value = ''
    try {
      await registerApi(form)
      // Langsung arahkan ke halaman login tanpa simpan session
      await router.push('/login')
    } catch (error) {
      const errors = error.response?.data?.errors
      errorMessage.value = errors
        ? Object.values(errors)[0][0]
        : (error.response?.data?.message || 'Registrasi gagal.')
    } finally {
      isLoading.value = false
    }
  }

  async function logout() {
    try {
      await logoutApi()
    } finally {
      localStorage.removeItem('token')
      localStorage.removeItem('role')
      localStorage.removeItem('user')
      isLoggedIn.value = false
      router.push({ name: 'auth.login' })
    }
  }

  return { isLoading, errorMessage, hasAdmin, isLoggedIn, checkAdminStatus, login, register, logout }
}