import { ref, computed } from 'vue'
import router from '../../Router/index.js'
import { loginApi, registerApi, logoutApi, checkAdminApi } from '../../Api/auth.api.js'
import { getApiErrorMessage, MESSAGES, createMessageRef } from '../../Format/format.js'

function getStoredUser() {
  try {
    return JSON.parse(localStorage.getItem('user') || 'null')
  } catch {
    return null
  }
}

const isLoggedIn = ref(!!localStorage.getItem('token'))
const currentUser = ref(getStoredUser())
const userName = computed(() => currentUser.value?.name || currentUser.value?.email || 'User')

export function useAuth() {
  const isLoading = ref(false)
  const errorMessage = createMessageRef('error')
  const hasAdmin = ref(true)  //default true agar  dropdown tidak ngedip  muncul sebelum cek API

  function setSessionAndRedirect(token, user) {
    localStorage.setItem('token', token)
    localStorage.setItem('role', user.role)
    localStorage.setItem('user', JSON.stringify(user))
    currentUser.value = user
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
      errorMessage.value = getApiErrorMessage(error, MESSAGES.auth.loginGagal)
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
      errorMessage.value = getApiErrorMessage(error, MESSAGES.auth.registerGagal)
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
      currentUser.value = null
      isLoggedIn.value = false
      router.push({ name: 'auth.login' })
    }
  }

  return { isLoading, errorMessage, hasAdmin, isLoggedIn, currentUser, userName, checkAdminStatus, login, register, logout }
}