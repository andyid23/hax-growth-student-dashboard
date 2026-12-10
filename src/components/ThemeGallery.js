/**
 * <theme-gallery> — TUGAS SISWA 2.
 *
 * Data: data/themes.json → d.core, d.familyBases, d.themes.
 * Tugas: galeri kartu tema (nama + jumlah varian + pratinjau warna).
 * Wajib: pratinjau warna dari token DDD (src/styles/ddd-tokens.css), kontras
 * teks latar minimal WCAG AA — akan diaudit dengan hax-a11y-audit.
 * Rubrik & syarat lengkap: docs/brief-tugas.md.
 */
import { loadJSON } from '../utils/loadJSON.js';

class ThemeGallery extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <article class="student-task">
        <h3>Theme Gallery</h3>
        <p class="todo">TODO (siswa): galeri tema. Data: data/themes.json</p>
      </article>`;
    // TODO: await loadJSON('themes') lalu render galeri di sini.
  }
}

customElements.define('theme-gallery', ThemeGallery);
