import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    port: 4000,
    host: true, // Listen on all local IPs
    open: true
  }
});
