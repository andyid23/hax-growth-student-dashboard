/**
 * <contributor-wall> — TUGAS SISWA 4.
 *
 * Data: data/contributors.json → d.people (kontributor ekosistem HAX).
 * Tugas: dinding kontributor + 1 visualisasi BARU yang tidak ada di starter,
 * mis. heatmap aktivitas kontributor per bulan (gabungkan dengan data/series.json).
 * Rubrik & syarat lengkap: docs/brief-tugas.md.
 */
import { loadJSON } from '../utils/loadJSON.js';

class ContributorWall extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <article class="student-task">
        <h3>Contributor Wall</h3>
        <p class="todo">TODO (siswa): dinding kontributor + visualisasi baru. Data: data/contributors.json</p>
      </article>`;
    // TODO: await loadJSON('contributors') lalu render di sini.
  }
}

customElements.define('contributor-wall', ContributorWall);
