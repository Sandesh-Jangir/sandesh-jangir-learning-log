import path from "node:path";
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import type { Plugin } from 'vite'

// Transforms .md files into default string exports so import.meta.glob can
// load them as raw content without Vite trying to parse them as JavaScript.
const markdownPlugin: Plugin = {
  name: 'markdown-raw-loader',
  enforce: 'pre',
  transform(code: string, id: string) {
    if (id.endsWith('.md')) {
      return `export default ${JSON.stringify(code)}`
    }
  },
}

// https://vite.dev/config/
// The base path must match your GitHub repository name so assets load
// correctly when the site is served from GitHub Pages.
// Replace "my-learning-blog" with your actual repository name.
export default defineConfig({
  plugins: [react(), markdownPlugin],
  base: '/sandesh-jangir-learning-log/',
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
})
