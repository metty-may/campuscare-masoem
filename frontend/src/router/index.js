import { createRouter, createWebHistory } from 'vue-router';
import Login from 'module "../views/Login.vue"';
import MahasiswaDashboard from '../views/MahasiswaDashboard.vue';
import AdminDashboard from '../views/AdminDashboard.vue';

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', component: Login },
  { path: '/mahasiswa', component: MahasiswaDashboard },
  { path: '/admin', component: AdminDashboard }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;