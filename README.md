# HAX Growth Student Dashboard

Tugas siswa: **adaptasi visual [hax.cloud](https://www.hax.cloud/)** dari data growth
ekosistem HAX ([haxtheweb/praw](https://github.com/haxtheweb/praw) → `ecosystem/build/data/growth/`).
Brief & rubrik lengkap: **[docs/brief-tugas.md](docs/brief-tugas.md)**.

## Cara pakai

Starter ini **tanpa build-step** — cukup web server statis:

```bash
npx serve .           # atau: python3 -m http.server 8000
```

Buka `index.html`. Semua komponen `<growth-chart>` dkk. adalah custom element vanilla.
Di console tersedia `window.__GROWTH__.init()` untuk inspeksi data mentah.

## Peta peniruan: hax.cloud → repo ini

| Di hax.cloud (temuan) | Di repo ini |
|---|---|
| hax.cloud = situs **HAXcms penuh** (`haxcms-site-builder`, `HAXCMSLitElementTheme`, wc-autoload) — visualnya *theme* HAXcms, bukan kode chart terpisah | Tidak menyalin kode situs asli; siswa menulis komponen sendiri memakai token DDD |
| Data growth di `praw/ecosystem/build/data/growth/` (6 JSON, dibuat `build_growth.py`) | `data/` — snapshot statis, asal-usul di `data/README.md` |
| Token desain DDD (`--ddd-*`) | `src/styles/ddd-tokens.css` (subset starter; siswa mengekstraksi nilai asli dari DevTools hax.cloud — bagian tugas poin 5) |
| Peta ekosistem/keanggotaan (JSON di `praw/ecosystem/web/`) | Konsumen analog: `repo-map`, `element-explorer` |

**Catatan riset**: tidak ada implementasi chart di repo praw — `ecosystem/web/`
hanya berisi data JSON/MMD. Jadi "meniru visual" = meniru *kesetiaan tampilan*
(warna DDD, tipografi, dark mode) dari hax.cloud, bukan menyalin rendering.

## Struktur

```
data/                 6 JSON growth (snapshot statis) + README asal-usul
src/components/       GrowthChart (contoh jadi) + 4 stub tugas siswa
src/styles/           ddd-tokens.css + global.css
src/utils/loadJSON.js helper fetch
docs/brief-tugas.md   brief GRASPS + rubrik Bloom
.github/workflows/    deploy GitHub Pages (statis, no-build)
```

## Lisensi

Apache-2.0 (lihat `LICENSE`, `NOTICE`) — data & konvensi desain bersumber dari
HAXTheWeb (haxtheweb/praw), juga Apache-2.0.
