# Brief Tugas — Dashboard Growth HAX (adaptasi hax.cloud)

Draf ditulis memakai kerangka **Bloom revised taxonomy** (skill `grad-blooms`) dan
**GRASPS** (skill `hax-ubd-grasps`) dari haxtheweb/praw. Guru: silakan sesuaikan
poin/level sebelum dibagikan.

## GRASPS

| Elemen | Isi |
|---|---|
| **G**oal | Membuat dashboard "growth ekosistem HAX" yang meniru rasa visual www.hax.cloud dari data statis praw |
| **R**ole | Frontend developer tim produk HAX fiktif |
| **A**udience | Pengunjung hax.cloud dan maintainer ekosistem |
| **S**ituation | Situs asli hax.cloud adalah situs HAXcms penuh — kita meniru *tampilannya*, bukan menyalin kodenya, memakai snapshot data `data/*.json` |
| **P**roduct | Dashboard 1 halaman dengan 4 komponen wajib + 1 visualisasi baru |
| **S**tandards | Rubrik Bloom di bawah; audit aksesibilitas & desain memakai pola hax |

## Pekerjaan wajib

1. `<element-explorer>` — data/elements.json → kartu + filter (keyboard-accessible)
2. `<theme-gallery>` — data/themes.json → galeri tema + pratinjau warna token DDD
3. `<repo-map>` — data/repos.json → treemap/bubble/diagram SVG sederhana
4. `<contributor-wall>` — data/contributors.json → dinding kontributor + **1 visualisasi baru hasil kreasi sendiri**
5. Isi token DDD di `src/styles/ddd-tokens.css` dengan nilai asli hasil inspeksi www.hax.cloud (DevTools → Styles → cari `--ddd-`) dan catat sumbernya
6. Mode gelap (`prefers-color-scheme`) tetap terbaca — kontras minimal WCAG AA

## Pola yang harus diikuti (sudah dicontohkan di `GrowthChart.js`)

- Custom element vanilla (tanpa framework, tanpa build-step)
- Semua warna/ukuran via `var(--ddd-*)`, tidak ada angka warna langsung di komponen
- Setiap visual punya `role="img"`/`aria-label` **dan** tabel data tersembunyi (`.visually-hidden`)
- Data statis dari `data/`, bukan live fetch

## Rubrik penilaian (Bloom revised, bobot%)

| Level | Bukti tugas | Bobot |
|---|---|---|
| **Remember** | Menyebutkan sumber data & lisensi dengan benar di README kelas/commit | 5% |
| **Understand** | Menjelaskan maksud tiap dataset (series/elements/themes/repos/contributors) di ringkasan singkat | 10% |
| **Apply** | 4 komponen wajib jalan, mengikuti pola `<growth-chart>` tanpa error console | 30% |
| **Analyze** | Visual menjawab pertanyaan: repo mana paling aktif? siapa kontributor utama? tren naik/turun? | 20% |
| **Evaluate** | Kritik tertulis singkat terhadap rancangan dashboard sendiri (UX, aksesibilitas, kejujuran data) | 15% |
| **Create** | Visualisasi baru yang datanya nyata, aksesibel, dan tidak ada di starter | 20% |

**Nol besar** untuk: data dipalsukan/mirrored dari situs lain tanpa atribusi, atau
tabel data tersembunyi dihapus.

## Cara mengumpulkan

1. `fork` repo ini → kerjakan di branch `tugas/<nama>` → pull request
2. PR harus memuat: 4 komponen + visualisasi baru + ringkasan "Understand" + kritik "Evaluate"
3. Penilaian otomatis dibantu: audit aksesibilitas (`hax-a11y-audit`), multimedia
   (`hax-multimedia-principles-audit`), dan umpan balik per siswa (`hax-feedback-design`)
