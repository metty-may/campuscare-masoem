<script setup>
import { ref } from 'vue';
import Navbar from '../components/Navbar.vue';

const ruanganId = ref('');
const kategoriId = ref('');
const judul = ref('');
const deskripsi = ref('');
const fileFoto = ref(null);

// Data contoh sementara untuk tampilan awal
const daftarLaporan = ref([
  { kode: 'TK-001', ruangan: 'Ruang Kelas c2.5', judul: 'AC Tidak Dingin', status: 'MENUNGGU' },
  { kode: 'TK-002', ruangan: 'Lab Jaringan', judul: 'Proyektor Buram', status: 'DIPROSES' }
]);

const handleFileChange = (event) => {
  fileFoto.value = event.target.files[0];
};

const kirimLaporan = () => {
  alert(`Laporan "${judul.value}" siap dikirim ke API!`);
  judul.value = '';
  deskripsi.value = '';
};
</script>

<template>
  <div class="bg-light min-vh-100">
    <Navbar roleTitle="Portal Mahasiswa" />

    <div class="container">
      <div class="row g-4">
        <!-- Kolom Kiri: Form Pengaduan -->
        <div class="col-md-5">
          <div class="card border-0 shadow-sm">
            <div class="card-header bg-white fw-bold">Buat Pengaduan Kerusakan</div>
            <div class="card-body">
              <form @submit.prevent="kirimLaporan">
                <div class="mb-3">
                  <label class="form-label">Lokasi Ruangan</label>
                  <select v-model="ruanganId" class="form-select" required>
                    <option value="">-- Pilih Ruangan --</option>
                    <option value="1">R-c2.5 - Ruang Kelas c2.5 </option>
                    <option value="2">LAB-JARINGAN - Lab Jaringan</option>
                    
                  </select>
                </div>
                <div class="mb-3">
                  <label class="form-label">Kategori Fasilitas</label>
                  <select v-model="kategoriId" class="form-select" required>
                    <option value="">-- Pilih Kategori --</option>
                    <option value="1">Pendingin Ruangan (AC)</option>
                    <option value="2">Proyektor & Audio</option>
                    <option value="3">Meja & Kursi</option>
                  </select>
                </div>
                <div class="mb-3">
                  <label class="form-label">Judul Kerusakan</label>
                  <input v-model="judul" type="text" class="form-control" placeholder="Contoh: AC bocor dan mati" required />
                </div>
                <div class="mb-3">
                  <label class="form-label">Deskripsi Detail</label>
                  <textarea v-model="deskripsi" class="form-control" rows="3" required></textarea>
                </div>
                <div class="mb-3">
                  <label class="form-label">Unggah Foto Bukti</label>
                  <input @change="handleFileChange" type="file" accept="image/*" class="form-control" />
                </div>
                <button type="submit" class="btn btn-primary w-100">Kirim Laporan</button>
              </form>
            </div>
          </div>
        </div>

        <!-- Kolom Kanan: Riwayat Pengaduan -->
        <div class="col-md-7">
          <div class="card border-0 shadow-sm">
            <div class="card-header bg-white fw-bold">Riwayat Pengaduan Saya</div>
            <div class="card-body">
              <table class="table table-hover align-middle">
                <thead class="table-light">
                  <tr>
                    <th>Kode</th>
                    <th>Ruangan</th>
                    <th>Kerusakan</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="item in daftarLaporan" :key="item.kode">
                    <td class="fw-bold">{{ item.kode }}</td>
                    <td>{{ item.ruangan }}</td>
                    <td>{{ item.judul }}</td>
                    <td>
                      <span class="badge bg-warning text-dark">{{ item.status }}</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>