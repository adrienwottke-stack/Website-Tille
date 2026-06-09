import { resolve } from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        produkte: resolve(__dirname, 'produkte.html'),
        service: resolve(__dirname, 'service.html'),
        mietgeraete: resolve(__dirname, 'mietgeraete.html'),
        ueberUns: resolve(__dirname, 'ueber-uns.html'),
        kontakt: resolve(__dirname, 'kontakt.html')
      }
    }
  }
});
