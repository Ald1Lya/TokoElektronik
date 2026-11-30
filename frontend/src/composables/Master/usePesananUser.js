import { ref } from 'vue'
import router from '../../Router/index.js'
import {
  getPemesananUserApi,
  getPemesananUserByIdApi,
  createPemesananUserApi,
  updatePemesananUserApi,
  deletePemesananUserApi,
} from '../../Api/pemesananuser'

export function usePesananUser(){
    const pemesanans = ref([])
    const pemesanan = ref(null)
    const pagination = ref({
      current_page:1,
      last_page:1,
      total:0,
      from: 1,
    })
    const search = ref('')
    const isLoading =ref(false)
    const errorMessage = ref('')


    // Ambil daftar pemesanan (mendukung pagination & search)
  async function fetchPemesanan(page = 1) {
    isLoading.value = true
    errorMessage.value = ''
    try {
      const response = await getPemesananUserApi({
        page,
        search: search.value,
      })

      const paginator = response.data.data
      pemesanans.value = paginator.data
      pagination.value = {
        current_page: paginator.current_page,
        last_page: paginator.last_page,
        total: paginator.total,
        from: paginator.from ||1,
      }
    } catch (error) {
      errorMessage.value =
        error.response?.data?.message || 'Gagal memuat data pemesanan.'
    } finally {
      isLoading.value = false
    }
  }



    // Ambil detail 1 pemesanan
  async function fetchPemesananById(id) {
    isLoading.value = true
    errorMessage.value = ''
    try {
      const response = await getPemesananUserByIdApi(id)
      pemesanan.value = response.data.data
      return response.data.data
    } catch (error) {
      errorMessage.value =
        error.response?.data?.message || 'Data pemesanan tidak ditemukan.'
    } finally {
      isLoading.value = false
    }
  }



  // Helper ubah object form biasa menjadi FormData (untuk upload gambar)
  function buildFormData(form) {
    const formData = new FormData()
    formData.append('produk_id', form.produk_id ?? '')
    // '' akan diubah middleware Laravel menjadi null => beli biasa
    formData.append('opsi', form.opsi || '') // Wajib dikirim meski kosong

    if (form.nohp) {
      formData.append('nohp', form.nohp)
    }

    if (form.no_admin) {
      formData.append('no_admin', form.no_admin)
    }

    // Gambar hanya dipakai untuk tukar tambah
    if (form.opsi === 'tukar_tambah') {
      if (form.gambar1 instanceof File) {
        formData.append('gambar1', form.gambar1)
      }
      if (form.gambar2 instanceof File) {
        formData.append('gambar2', form.gambar2)
      }
      if (form.gambar3 instanceof File) {
        formData.append('gambar3', form.gambar3)
      }
    }
    return formData
  }


    // Tambah pemesanan baru
  async function tambahPemesanan(form) {
    isLoading.value = true
    errorMessage.value = ''
    try {
      const formData = buildFormData(form)
      await createPemesananUserApi(formData)
      router.push({ name: 'user.pemesanan' })
    } catch (error) {
      const errors = error.response?.data?.errors
      errorMessage.value = errors
        ? Object.values(errors)[0][0]
        : error.response?.data?.message || 'Gagal menambah pemesanan.'
    } finally {
      isLoading.value = false
    }
  }


    // Update pemesanan
  async function ubahPemesanan(id, form) {
    isLoading.value = true
    errorMessage.value = ''
    try {
      const formData = buildFormData(form)
      await updatePemesananUserApi(id, formData)
      router.push({ name: 'user.pemesanan' })
    } catch (error) {
      const errors = error.response?.data?.errors
      errorMessage.value = errors
        ? Object.values(errors)[0][0]
        : error.response?.data?.message || 'Gagal memperbarui pemesanan.'
    } finally {
      isLoading.value = false
    }
  }

    // Hapus pemesanan
  async function hapusPemesanan(id) {
    isLoading.value = true
    errorMessage.value = ''
    try {
      await deletePemesananUserApi(id)
      await fetchPemesanan(pagination.value.current_page)
    } catch (error) {
      errorMessage.value =
        error.response?.data?.message || 'Gagal menghapus pemesanan.'
    } finally {
      isLoading.value = false
    }
  }

  return {
    pemesanans,
    pemesanan,
    pagination,
    search,
    isLoading,
    errorMessage,
    fetchPemesanan,
    fetchPemesananById,
    tambahPemesanan,
    ubahPemesanan,
    hapusPemesanan,
  }

}
