import { reactive, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { useAuth } from '../../../Composables/Auth/useAuth'



export function AuthRegister(){
const { isLoading, errorMessage, hasAdmin, checkAdminStatus, register } = useAuth()

const roles = [
  { label: 'Admin', value: 'admin' },
  { label: 'User', value: 'user' },
]

const form = reactive({
  name: '',
  email: '',
  password: '',
  password_confirmation: '',
  role: 'admin', // default admin jika belum ada admin
})

onMounted(async () => {
  await checkAdminStatus()
  form.role = hasAdmin.value ? 'user' : 'admin'
})


return {
    isLoading,
    errorMessage,
    hasAdmin,
    checkAdminStatus,
    register,
    roles,
    form,
}

}