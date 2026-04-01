// Vite configuration file that sets up the React plugin for JSX transformation and fast hot module replacement support
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Exporting the Vite config with React plugin enabled to handle JSX syntax and provide optimized development server experience
export default defineConfig({
    plugins: [react()],
})
