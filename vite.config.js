import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  root: '.', // Ensure Vite starts from the root directory
  build: {
    outDir: 'build', // Specify where to generate the output
    rollupOptions: {
      input: './public/index.html', // Explicitly specify the input file
    },
  },
});
