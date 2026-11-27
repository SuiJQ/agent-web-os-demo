import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'

export default defineConfig({
  base: '/agent-web-os-demo/',
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
  ],
})
