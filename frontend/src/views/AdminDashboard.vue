<script setup>
import { ref } from 'vue';
import Navbar from '../components/Navbar.vue';

const tiketMasuk = ref([
  { id: 1, kode: 'TK-001', pelapor: 'M.Fawaid', ruangan: 'R-c2.5', judul: 'AC Tidak Dingin', status: 'MENUNGGU', catatan: '' },
  { id: 2, kode: 'TK-002', pelapor: 'Rafandi', ruangan: 'LAB-JARINGAN', judul: 'Proyektor Buram', status: 'DIPROSES', catatan: 'Teknisi sedang mengecek kabel HDMI' }
]);

const simpanPerubahan = (tiket) => {
  alert(`Status tiket ${tiket.kode} diubah menjadi ${tiket.status}`);
};
</script>

<template>
  <div class="bg-light min-vh-100">
    <Navbar roleTitle="Admin Sarpras">
      <template #menu>
        <router-link to="/admin/cetak" class="btn btn-light btn-sm">
          Cetak Rekap Bulanan
        </router-link>
      </template>
    </Navbar>

    <div class="container">
      <div class="card border-0 shadow-sm">
        <div class="card-header bg-white fw-bold">Daftar Pengaduan Fasilitas Masuk</div>
        <div class="card-body table-responsive">
          <table class="table table-bordered align-middle">
            <thead class="table-light">
              <tr>
                <th>Kode</th>
                <th>Pelapor</th>
                <th>Ruangan</th>
                <th>Keluhan</th>
                <th>Update Status</th>
                <th>Catatan Penanganan</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="t in tiketMasuk" :key="t.id">
                <td class="fw-bold">{{ t.kode }}</td>
                <td>{{ t.pelapor }}</td>
                <td>{{ t.ruangan }}</td>
                <td>{{ t.judul }}</td>
                <td>
                  <select v-model="t.status" class="form-select form-select-sm">
                    <option value="MENUNGGU">MENUNGGU</option>
                    <option value="DIPROSES">DIPROSES</option>
                    <option value="SELESAI">SELESAI</option>
                  </select>
                </td>
                <td>
                  <input v-model="t.catatan" type="text" class="form-control form-control-sm" placeholder="Catatan..." />
                </td>
                <td>
                  <button @click="simpanPerubahan(t)" class="btn btn-success btn-sm">Simpan</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>