# Data — snapshot statis growth ekosistem HAX

Salinan dari `haxtheweb/praw` → `ecosystem/build/data/growth/` (lisensi Apache-2.0).

| File        | Isi                                                                 |
|-------------|----------------------------------------------------------------------|
| series.json | deret waktu bulanan (komit, kontributor, dll) — dipakai contoh `<growth-chart>` |
| payload.json| ringkasan beban browser per jalur pengguna (siteBySite)               |
| elements.json | katalog elemen web HAX — tugas `<element-explorer>`                 |
| themes.json | katalog tema — tugas `<theme-gallery>`                                |
| repos.json  | repositori ekosistem — tugas `<repo-map>`                             |
| contributors.json | kontributor — tugas `<contributor-wall>`                        |

**Asal-usul snapshot**
- Dibuat upstream: 2026-11-30 (lihat `meta.generated` di tiap file)
- Generator upstream: `ecosystem/build/build_growth.py` di praw
- Commit sumber upstream: `da2f21eae5009448ac3dcfb996d3abb130c2cc77` (meta.source.webcomponents)
- Sumber mentah: https://github.com/haxtheweb/praw/tree/main/ecosystem/build/data/growth

Sengaja **statis** (bukan live-fetch): tugas harus stabil saat penilaian dan tidak
bergantung pada regenerasi build upstream. Kalau mau data lebih segar, pakai URL
raw GitHub — dan catat di README.md kapan snapshot-nya diambil.
