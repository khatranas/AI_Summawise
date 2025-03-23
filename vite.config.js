import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import path from 'path';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  server: {
    proxy: {
      '/api': {
        target: 'http://52.163.63.205',
        changeOrigin: true,
        secure: false,
        // Nếu API của bạn không có tiền tố '/api' ở phía server, hãy bỏ comment dòng dưới đây
        // rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  }
});
