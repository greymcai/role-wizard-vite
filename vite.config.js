import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/role-wizard-vite/', // <-- MUST match the repo name
})
