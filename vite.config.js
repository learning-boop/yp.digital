import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { adminApi } from './server/admin.js';
import { listingsApi } from './server/listings.js';
import { photosApi } from './server/photos.js';

// Saves Add business listings and runs the approval page while the site runs with `npm run dev` or `npm run preview`
const use = (server) => { server.middlewares.use('/api/listings', listingsApi); server.middlewares.use('/api/photos', photosApi); server.middlewares.use('/api/admin', adminApi); };
const listings = { name: 'listings-api', configureServer: use, configurePreviewServer: use };

// The site has real page addresses (/city/pune), so it must sit at the root of the domain.
export default defineConfig({
  base: '/',
  plugins: [react(), listings],
  // data/ holds owners' phone numbers: never hand its files to a browser
  server: { watch: { ignored: ['**/data/**'] }, fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/data/**', '*.db', '*.db-*'] } },
});
