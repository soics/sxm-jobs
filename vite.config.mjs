// Builds the home hero (src/hero) into web/hero as hashed ES modules. build.py reads the manifest.
let paneCSS;
export default {
  base: './',
  publicDir: false,
  // Tweakpane embeds an inline style. Let Vite load it as a local stylesheet under the strict CSP.
  plugins: [{
    name: 'external-pane-css',
    resolveId(id) { if (id === 'virtual:pane.css') return id; },
    load(id) { if (id === 'virtual:pane.css') return paneCSS; },
    transform(code, id) {
      if (!id.endsWith('/tweakpane/dist/tweakpane.js')) return;
      const rule = code.match(/css: '([^'\\]+)',/);
      if (!rule) throw Error('Review the updated Tweakpane CSS format');
      paneCSS = rule[1];
      return "import 'virtual:pane.css';\n" + code.replace(rule[0], '');
    }
  }],
  build: {
    outDir: 'web/hero', emptyOutDir: true, manifest: true, target: 'es2022',
    modulePreload: { polyfill: false },
    rolldownOptions: { input: 'src/hero/main.js' },
    chunkSizeWarningLimit: 700, // the scene chunk is three + gsap + lenis: ~185 KB gzip, inside the 300 KB hero budget
  },
};
