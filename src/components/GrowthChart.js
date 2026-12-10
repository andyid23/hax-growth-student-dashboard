/**
 * <growth-chart> — CONTOH YANG SUDAH JADI. Jangan diubah saat mengerjakan tugas;
 * pakai sebagai referensi pola: custom element vanilla (tanpa framework),
 * loadJSON, render SVG sendiri, plus tabel data tersembunyi untuk screen reader.
 *
 * Data: data/series.json → d.series (mis. "commits": komit per bulan seluruh repo HAX).
 * Atribut: series="commits" | "contributors" | "repos" (lihat keys d.series).
 */
import { loadJSON } from '../utils/loadJSON.js';

class GrowthChart extends HTMLElement {
  connectedCallback() {
    this.render();
  }

  async render() {
    const key = this.getAttribute('series') || 'commits';
    this.innerHTML = '<p class="loading">Memuat data…</p>';
    let d;
    try {
      d = await loadJSON('series');
    } catch (e) {
      this.innerHTML = `<p class="error">⚠️ ${e.message}</p>`;
      return;
    }
    const entry = (d.series || []).find((s) => s.key === key);
    if (!entry) {
      this.innerHTML = `<p class="error">⚠️ series "${key}" tidak ada. Pilih salah satu: ${(d.series || []).map((s) => s.key).join(', ')}</p>`;
      return;
    }
    const values = entry.values || [];
    const months = d.months || [];
    this.innerHTML = this.svg(values, months, entry.label) + this.table(values, months);
  }

  /** SVG line chart sederhana — siswa bebas mengganti dengan visual sendiri. */
  svg(values, months, label) {
    const W = 720, H = 240, pad = { l: 40, r: 12, t: 16, b: 28 };
    const max = Math.max(...values, 1);
    const stepX = (W - pad.l - pad.r) / Math.max(values.length - 1, 1);
    const scaleY = (v) => H - pad.b - (v / max) * (H - pad.t - pad.b);
    const pts = values.map((v, i) => `${pad.l + i * stepX},${scaleY(v)}`).join(' ');

    // garis grid + label sumbu Y
    const grid = [0, 0.5, 1].map((f) => {
      const y = scaleY(max * f);
      return `<line x1="${pad.l}" y1="${y}" x2="${W - pad.r}" y2="${y}" stroke="var(--ddd-border, #ccc)"></line>
              <text x="${pad.l - 6}" y="${y + 4}" text-anchor="end" class="tick">${Math.round(max * f)}</text>`;
    }).join('');
    // label sumbu X tiap ~6 bulan
    const xlabels = months.map((m, i) => (i % 6 === 0
      ? `<text x="${pad.l + i * stepX}" y="${H - 8}" text-anchor="middle" class="tick">${m}</text>`
      : '')).join('');

    return `
      <figure>
        <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Grafik ${label}: ${values.length} bulan, puncak ${max}">
          ${grid}
          <polyline points="${pts}" fill="none" stroke="var(--ddd-primary, #231f20)" stroke-width="2"></polyline>
          ${xlabels}
          <text x="${W - pad.r}" y="${pad.t - 4}" text-anchor="end" class="caption">${label} — data statis ${new Date().getFullYear()}</text>
        </svg>
      </figure>`;
  }

  /** Tabel tersembunyi: alternatif aksesibel bagi screen reader (lihat hax-a11y-audit). */
  table(values, months) {
    const rows = values.map((v, i) => `<tr><td>${months[i] ?? i + 1}</td><td>${v}</td></tr>`).join('');
    return `
      <table class="visually-hidden">
        <caption>Data grafik (alternatif aksesibel)</caption>
        <thead><tr><th scope="col">Bulan</th><th scope="col">Nilai</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>`;
  }
}

customElements.define('growth-chart', GrowthChart);
