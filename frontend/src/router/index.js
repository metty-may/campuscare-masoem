import { createRouter, createWebHistory } from 'vue-router';
import LoginView from '../views/LoginView.vue';
import MahasiswaDashboard from '../views/MahasiswaDashboard.vue';
import AdminDashboard from '../views/AdminDashboard.vue';
import CetakRekapView from '../views/CetakRekapView.vue';

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', component: LoginView },
  { path: '/mahasiswa', component: MahasiswaDashboard },
  { path: '/admin', component: AdminDashboard },
  { path: '/admin/cetak', component: CetakRekapView }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;