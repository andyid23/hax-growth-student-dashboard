/**
 * <student-report> — komponen GURU (bukan tugas siswa): membaca payload
 * penilaian dan menampilkan rekap kelas + tabel per siswa.
 *
 * Data: data/penilaian/contoh.json (skema penilaian-siswa/v1, lihat schema-v1.json).
 * Payload ini selaras dengan skill jurnal-penilaian-siswa: jurnal per siswa
 * (nis, nama, level mahir|cukup|perlu-bimbingan, skor 0-100, bukti, remidi)
 * diagregasi per kelas/tugas jadi satu file — guru tinggal menimpa contoh.json
 * dengan payload asli, atau membuat file kelas lain lalu set atribut:
 *   <student-report payload="penilaian/kelas-xrpl1"></student-report>
 *
 * Aksesibilitas: tabel punya caption + th scope; level/skor juga tersaji
 * sebagai teks (bukan hanya warna) — pola hasil audit hax-a11y-audit.
 */
import { loadJSON } from '../utils/loadJSON.js';

const LEVEL_LABEL = { 'mahir': 'Mahir', 'cukup': 'Cukup', 'perlu-bimbingan': 'Perlu bimbingan' };

class StudentReport extends HTMLElement {
  connectedCallback() {
    this.render();
  }

  async render() {
    const name = this.getAttribute('payload') || 'penilaian/contoh';
    this.innerHTML = '<p class="loading">Memuat penilaian…</p>';
    let d;
    try {
      d = await loadJSON(name);
    } catch (e) {
      this.innerHTML = `<p class="error">⚠️ ${e.message}</p>`;
      return;
    }
    const siswa = d.siswa || [];
    const meta = d.meta || {};
    const avg = siswa.length ? Math.round(siswa.reduce((s, x) => s + x.skor, 0) / siswa.length) : 0;
    const byLevel = { 'mahir': 0, 'cukup': 0, 'perlu-bimbingan': 0 };
    siswa.forEach((x) => { if (byLevel[x.level] !== undefined) byLevel[x.level] += 1; });
    const needRemidi = siswa.filter((x) => x.remidi).length;

    this.innerHTML = `
      <article>
        <h3>Rekap penilaian — ${meta.kelas ?? '?'} / ${meta.tugas ?? '?'}</h3>
        <p>
          ${siswa.length} siswa · rata-rata skor <strong>${avg}</strong> ·
          Mahir ${byLevel['mahir']}, Cukup ${byLevel['cukup']},
          Perlu bimbingan ${byLevel['perlu-bimbingan']} · ${needRemidi} remidi
        </p>
        ${this.table(siswa)}
      </article>`;
  }

  table(siswa) {
    const rows = siswa.map((x) => {
      const komponen = Object.entries(x.komponen || {})
        .map(([k, v]) => `${k}:${v}`).join(', ') || '—';
      const audit = Object.entries(x.audit || {})
        .map(([k, v]) => `${k}=${v}`).join(', ') || '—';
      return `<tr>
        <td>${x.nis}</td><td>${x.nama}</td><td>${x.skor}</td>
        <td>${LEVEL_LABEL[x.level] ?? x.level}</td>
        <td>${komponen}</td><td>${audit}</td>
        <td>${x.remidi ? 'Ya — ' + x.remidi : 'Tidak'}</td>
      </tr>`;
    }).join('');
    return `
      <table>
        <caption>Penilaian per siswa — ${new Date().getFullYear()} (skema penilaian-siswa/v1)</caption>
        <thead><tr>
          <th scope="col">NIS</th><th scope="col">Nama</th><th scope="col">Skor</th>
          <th scope="col">Level</th><th scope="col">Komponen</th><th scope="col">Audit</th>
          <th scope="col">Remidi</th>
        </tr></thead>
        <tbody>${rows}</tbody>
      </table>`;
  }
}

customElements.define('student-report', StudentReport);
