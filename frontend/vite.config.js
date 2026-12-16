import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// The proxy passes every /api request on to the back end (port 3005).
export default defineConfig({ plugins: [react()], server: { proxy: { '/api': 'http://127.0.0.1:3005' } } })
