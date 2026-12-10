/**
 * <repo-map> — TUGAS SISWA 3.
 *
 * Data: data/repos.json → d.repos (daftar repo ekosistem HAX + metrik).
 * Tugas: peta repositori — pilih satu bentuk: treemap, bubble chart, atau diagram
 * sederhana berbasis SVG (contoh pola SVG ada di GrowthChart.js).
 * Wajib: setiap bentuk punya teks alternatif + tabel data tersembunyi.
 * Rubrik & syarat lengkap: docs/brief-tugas.md.
 */
import { loadJSON } from '../utils/loadJSON.js';

class RepoMap extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <article class="student-task">
        <h3>Repo Map</h3>
        <p class="todo">TODO (siswa): peta repositori. Data: data/repos.json</p>
      </article>`;
    // TODO: await loadJSON('repos') lalu render peta di sini.
  }
}

customElements.define('repo-map', RepoMap);
