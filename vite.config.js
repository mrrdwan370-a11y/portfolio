import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages project site: https://mrrdwan370-a11y.github.io/portfolio/
export default defineConfig({
  base: '/portfolio/',
  plugins: [react()],
  build: { outDir: 'dist', assetsDir: 'assets', cssCodeSplit: false },
})
