
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true,
    // Proxy removido: Estamos conectando diretamente em http://127.0.0.1:3002
    // para evitar complexidade e erros de redirecionamento 404.
  }
});
