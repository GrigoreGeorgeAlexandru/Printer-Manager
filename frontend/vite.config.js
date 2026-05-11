import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: "./src/tests/setup.js",

    coverage: {
    reporter: ["text", "html"],
  },
  },

  server: {
  host: true,
  hmr: {
    protocol: "ws",
    host: "localhost"
  }
}
  }
)


