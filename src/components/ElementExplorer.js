/**
 * <element-explorer> — TUGAS SISWA 1.
 *
 * Data: data/elements.json → d.elements (daftar elemen HAX: nama, deskripsi, dll).
 * Tugas: render kartu untuk tiap elemen + input filter berdasarkan nama/kata kunci.
 * Wajib: filter bisa dipakai keyboard, kartu pakai token DDD, ada heading, tabel
 * alternatif tersembunyi untuk screen reader (contoh polanya di GrowthChart.js).
 * Rubrik & syarat lengkap: docs/brief-tugas.md.
 */
import { loadJSON } from '../utils/loadJSON.js';

class ElementExplorer extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <article class="student-task">
        <h3>Element Explorer</h3>
        <p class="todo">TODO (siswa): kartu daftar elemen + filter. Data: data/elements.json</p>
      </article>`;
    // TODO: await loadJSON('elements') lalu render kartu + filter di sini.
  }
}

customElements.define('element-explorer', ElementExplorer);
