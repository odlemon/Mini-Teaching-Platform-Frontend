import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [vue()],
    resolve: {
      alias: {
        '@': '/src',
        '@api': '/src/api',
        '@stores': '/src/stores',
        '@composables': '/src/composables',
        '@components': '/src/components',
        '@pages': '/src/pages',
        '@utils': '/src/utils'
      }
    },
    server: {
      port: Number(env.VITE_DEV_SERVER_PORT),
      proxy: env.VITE_PROXY_TARGET
        ? {
            '/api': {
              target: env.VITE_PROXY_TARGET,
              rewrite: (path) => path.replace(/^\/api/, '')
            }
          }
        : undefined
    }
  }
})
