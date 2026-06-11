import { defineConfig } from 'vite'
import tailwindcss from "@tailwindcss/vite" // 1. import tailwind plugin
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import babel from '@rolldown/plugin-babel';

export default defineConfig({
  plugins: [
    babel({
      presets: [reactCompilerPreset()]
    }),
    react(),
    tailwindcss(), // 2. tailwindcss plugin
  ],
})
