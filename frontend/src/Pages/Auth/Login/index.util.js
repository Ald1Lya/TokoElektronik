import { ref, reactive, computed } from 'vue'
import { useAuth } from '../../../Composables/Auth/useAuth'


export function AuthLogin(){
const { isLoading, errorMessage, login } = useAuth()

const showPassword = ref(false)
const form = reactive({ email: '', password: '', remember: false })
const passwordInputType = computed(() => (showPassword.value ? 'text' : 'password'))
const togglePassword = () => (showPassword.value = !showPassword.value)

return {
    isLoading,
    errorMessage,
    login,
    showPassword,
    form,
    passwordInputType,
    togglePassword,
}

}