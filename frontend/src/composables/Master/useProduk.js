import { ref } from 'vue'
import router from '../../Router'
import {
  getProdukApi,
  getProdukByIdApi,
  createProdukApi,
  updateProdukApi,
  deleteProdukApi,
} from '../../Api/produk.api'
import { getApiErrorMessage, MESSAGES, createMessageRef } from '../../Format/format.js'

const successMessage = createMessageRef('success')

export function useProduk(){
    const produks=ref([])
    const produk=ref(null)
    const pagination = ref({
        current_page:1,
        last_page:1,
        total:0,
        from: 1,
    })
    const search = ref('')
    const isLoading =ref(false)
    const errorMessage = createMessageRef('error')


    // Ambil daftar produk (mendukung pagination & search)
  async function fetchProduk(page = 1) {
    isLoading.value = true
    errorMessage.value = ''
    try {
      const response = await getProdukApi({
        page,
        search: search.value,
      })

      const paginator = response.data.data
      produks.value = paginator.data
      pagination.value = {
        current_page: paginator.current_page,
        last_page: paginator.last_page,
        total: paginator.total,
        from:paginator.from ||1,
      }
    } catch (error) {
      errorMessage.value = getApiErrorMessage(error, MESSAGES.produk.gagalMuat)
    } finally {
      isLoading.value = false
    }
  }



  // Ambil detail 1 produk untuk halaman edit
  async function fetchProdukById(id) {
    isLoading.value = true
    errorMessage.value = ''
    try {
      const response = await getProdukByIdApi(id)
      produk.value = response.data.data
      return response.data.data
    } catch (error) {
      errorMessage.value = getApiErrorMessage(error, MESSAGES.produk.tidakDitemukan)
    } finally {
      isLoading.value = false
    }
  }



  // Helper ubah object form biasa menjadi FormData (untuk upload gambar)
  function buildFormData(form) {
    const formData = new FormData()
    formData.append('name', form.name ?? '')
    formData.append('kategori_id', form.kategori_id ?? '')
    formData.append('brand_id', form.brand_id ?? '')
    formData.append('harga', form.harga ?? '')
    formData.append('stok', form.stok ?? '')
    formData.append('batas_stok', form.batas_stok ?? '')
    formData.append('status', form.status ?? 'aktif')
    formData.append('grade', form.grade ?? '')
    formData.append('deskripsi', form.deskripsi ?? '')

    if (form.gambar instanceof File) {
      formData.append('gambar', form.gambar)
    }
    return formData
  }


  // Tambah produk baru
  async function tambahProduk(form) {
    isLoading.value = true
    errorMessage.value = ''
    successMessage.value = ''
    try {
      const formData = buildFormData(form)
      await createProdukApi(formData)
      successMessage.value = MESSAGES.produk.berhasilTambah
      router.push({ name: 'admin.produk' })
    } catch (error) {
      errorMessage.value = getApiErrorMessage(error, MESSAGES.produk.gagalTambah)
    } finally {
      isLoading.value = false
    }
  }

  // Update produk
  async function editProduk(id, form) {
    isLoading.value = true
    errorMessage.value = ''
    successMessage.value = ''
    try {
      const formData = buildFormData(form)
      await updateProdukApi(id, formData)
      successMessage.value = MESSAGES.produk.berhasilUbah
      router.push({ name: 'admin.produk' })
    } catch (error) {
      errorMessage.value = getApiErrorMessage(error, MESSAGES.produk.gagalUbah)
    } finally {
      isLoading.value = false
    }
  }

  // Hapus produk
  async function hapusProduk(id) {
    isLoading.value = true
    errorMessage.value = ''
    successMessage.value = ''
    try {
      await deleteProdukApi(id)
      successMessage.value = MESSAGES.produk.berhasilHapus
      await fetchProduk(pagination.value.current_page)
    } catch (error) {
      errorMessage.value = getApiErrorMessage(error, MESSAGES.produk.gagalHapus)
    } finally {
      isLoading.value = false
    }
  }

  return {
    produks,
    produk,
    pagination,
    search,
    isLoading,
    errorMessage,
    successMessage,
    fetchProduk,
    fetchProdukById,
    tambahProduk,
    editProduk,
    hapusProduk,
  }

}
