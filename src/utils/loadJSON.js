/**
 * loadJSON — helper fetch JSON lokal dengan pesan error yang ramah siswa.
 *
 * Data diambil dari /data/*.json (snapshot statis, bukan live fetch) supaya
 * tugas stabil: lihat data/README.md untuk asal-usul snapshot.
 *
 * @param {string} name  nama file tanpa .json, mis. "series"
 * @returns {Promise<Object>}
 */
export async function loadJSON(name) {
  const url = `data/${name}.json`;
  let res;
  try {
    res = await fetch(url);
  } catch (e) {
    throw new Error(`Gagal mengakses ${url} — jalankan lewat web server lokal (npx serve .), jangan buka file:// langsung.`);
  }
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} saat memuat ${url}`);
  }
  return res.json();
}
