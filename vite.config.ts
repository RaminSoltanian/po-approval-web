/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Only used when the UI runs against the real API. With MSW mocks, no API is needed.
    proxy: {
      '/api': 'http://localhost:5021',
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    // CI runs before the first test exists. Remove once Task 1 adds tests.
    passWithNoTests: true,
  },
})
