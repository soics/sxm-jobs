// Builds the home hero (src/hero) into web/hero as hashed ES modules. build.py reads the manifest.
export default {
  base: './',
  publicDir: false,
  build: {
    outDir: 'web/hero', emptyOutDir: true, manifest: true, target: 'es2022',
    modulePreload: { polyfill: false },
    rolldownOptions: { input: 'src/hero/main.js' },
    chunkSizeWarningLimit: 700, // the scene chunk is three + gsap + lenis: ~185 KB gzip, inside the 300 KB hero budget
  },
};
