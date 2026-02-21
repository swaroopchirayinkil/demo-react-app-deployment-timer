import { defineConfig } from 'vite'

export default defineConfig({
  define: {
    __DEPLOY_TIMESTAMP__: JSON.stringify(new Date().toISOString()),
  },
})
