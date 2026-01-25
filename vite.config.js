import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  // 개발 서버 설정(cors 통과를 위해)
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8080/api',
        changeOrigin: true,
        rewrite: path => {
          //console.log('🔥 proxy hit:', path)
          return path.replace(/^\/api/, '')
        }
        //rewrite: (path) => path.replace(/^\/api/, '') 
      }
    }
  }
})
