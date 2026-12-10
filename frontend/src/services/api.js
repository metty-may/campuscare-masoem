import axios from 'axios';

// URL backend lokal Cloudflare Workers (Wrangler)
// Nanti saat sudah di-deploy ke Cloudflare Workers, ganti baseURL dengan URL backend yang sudah di-deploy.
const api = axios.create({
  baseURL: 'http://localhost:8787/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

export default api;