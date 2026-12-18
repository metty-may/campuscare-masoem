<template>
  <div class="login-container">
    <div class="login-card">
      <h2>CampusCare</h2>
      <p class="subtitle">Sistem Pengaduan Kerusakan Fasilitas Kampus</p>

      <form @submit.prevent="handleLogin">
        <div class="form-group">
          <label for="email">Email / NIM</label>
          <input
            type="text"
            id="email"
            v-model="email"
            placeholder="Masukkan email atau NIM..."
            required
          />
        </div>

        <div class="form-group">
          <label for="password">Password</label>
          <input
            type="password"
            id="password"
            v-model="password"
            placeholder="Masukkan password..."
            required
          />
        </div>

        <div class="form-group">
          <label for="role">Masuk Sebagai</label>
          <select id="role" v-model="role">
            <option value="MAHASISWA">Mahasiswa</option>
            <option value="ADMIN">Admin / Petugas</option>
          </select>
        </div>

        <p v-if="errorMessage" class="error-msg">{{ errorMessage }}</p>

        <button type="submit" :disabled="isLoading">
          {{ isLoading ? 'Memproses...' : 'Masuk' }}
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const email = ref('')
const password = ref('')
const role = ref('mahasiswa')
const errorMessage = ref('')
const isLoading = ref(false)

async function handleLogin() {
  errorMessage.value = ''
  isLoading.value = true

  try {
    // Sesuaikan URL endpoint dengan backend temanmu jika sudah ada
    const response = await fetch('http://localhost:8787/api', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: email.value,
        password: password.value,
        role: role.value
      })
    })

    if (!response.ok) {
      throw new Error('Email atau password salah!')
    }

    const data = await response.json()

    // Simpan data sesi user ke localStorage
    localStorage.setItem('user', JSON.stringify(data.user || { email: email.value, role: role.value }))

    // Arahkan ke dashboard sesuai peran
    const userRole = data.user?.role || role.value
    if (userRole === 'admin') {
      router.push('/admin')
    } else {
      router.push('/mahasiswa')
    }
  } catch (error) {
    // Fallback sementara jika backend belum aktif agar tetap bisa diuji tampilannya
    console.warn('Login API belum terhubung, menggunakan mode uji coba:', error.message)
    localStorage.setItem('user', JSON.stringify({ email: email.value, role: role.value }))
    
    if (role.value === 'admin') {
      router.push('/admin')
    } else {
      router.push('/mahasiswa')
    }
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
.login-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f3f4f6;
  font-family: sans-serif;
}

.login-card {
  background: white;
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 400px;
}

h2 {
  margin: 0;
  text-align: center;
  color: #1e3a8a;
}

.subtitle {
  text-align: center;
  color: #6b7280;
  font-size: 0.9rem;
  margin-bottom: 1.5rem;
}

.form-group {
  margin-bottom: 1rem;
}

label {
  display: block;
  margin-bottom: 0.4rem;
  font-weight: 600;
  font-size: 0.9rem;
  color: #374151;
}

input,
select {
  width: 100%;
  padding: 0.65rem;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 0.95rem;
  box-sizing: border-box;
}

button {
  width: 100%;
  padding: 0.75rem;
  background-color: #1d4ed8;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  margin-top: 0.5rem;
}

button:hover {
  background-color: #1e40af;
}

button:disabled {
  background-color: #93c5fd;
  cursor: not-allowed;
}

.error-msg {
  color: #dc2626;
  font-size: 0.85rem;
  margin-bottom: 0.5rem;
}
</style>