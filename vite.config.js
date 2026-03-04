import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // replace <REPO_NAME> with your GitHub repo name; keep the leading and trailing slashes
  base: process.env.NODE_ENV === 'production' ? '/<REPO_NAME>/' : '/',
  plugins: [react()],
})
