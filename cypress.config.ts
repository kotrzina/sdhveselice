import { defineConfig } from 'cypress'

export default defineConfig({
  viewportWidth: 1280,
  viewportHeight: 1200,
  e2e: {
    baseUrl: 'http://localhost:3000',
  },
})
