/**
 * Bootstrap: semua komponen adalah custom element yang render sendiri saat
 * terpasang di HTML — tidak ada framework, tidak ada build-step.
 */
import './components/GrowthChart.js';
import './components/ElementExplorer.js';
import './components/ThemeGallery.js';
import './components/RepoMap.js';
import './components/ContributorWall.js';
import './components/StudentReport.js';

// Debug helper untuk siswa (cek di console: window.__GROWTH__).
import { loadJSON } from './utils/loadJSON.js';
window.__GROWTH__ = {
  loadJSON,
  async init() {
    for (const name of ['series', 'elements', 'themes', 'repos', 'contributors']) {
      try {
        this[name] = await loadJSON(name);
      } catch (e) {
        console.warn(`[growth] gagal memuat ${name}:`, e.message);
      }
    }
    console.log('[growth] data siap:', Object.keys(this).filter((k) => k !== 'init'));
    return this;
  },
};
window.__GROWTH__.init();
