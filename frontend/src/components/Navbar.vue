<script setup>
import { useRouter } from 'vue-router';

defineProps({
  roleTitle: {
    type: String,
    default: 'CampusCare'
  }
});

const router = useRouter();

const handleLogout = () => {
  localStorage.removeItem('user');
  router.push('/login');
};
</script>

<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm mb-4">
    <div class="container">
      <span class="navbar-brand fw-bold">CampusCare — {{ roleTitle }}</span>
      <div class="d-flex align-items-center gap-2">
        <slot name="menu"></slot>
        <button @click="handleLogout" class="btn btn-outline-light btn-sm">
          Keluar
        </button>
      </div>
    </div>
  </nav>
</template>