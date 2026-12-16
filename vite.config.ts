import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'
import { coverageConfigDefaults } from 'vitest/config'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    unstubGlobals: true,
    unstubEnvs: true,
    coverage: {
      exclude: [...coverageConfigDefaults.exclude, 'src/mocks/**', 'src/test/**'],
    },
  },
  resolve: {
    tsconfigPaths: true,
  },
})
