const KURS_USD_KE_IDR = 16000;

/**
 * Mengubah angka harga menjadi format mata uang Rupiah (contoh: Rp 1.500.000).
 */
export function formatRupiah(hargaUsd) {
  const nominalIdr = Math.round(Number(hargaUsd || 0) * KURS_USD_KE_IDR);
  const terformat = nominalIdr
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `Rp ${terformat}`;
}

/**
 * Mengubah slug kategori (misal: "mobile-accessories") menjadi label rapi.
 */
export function formatKategori(kategori) {
  if (!kategori) return '';
  return kategori
    .split('-')
    .map((kata) => kata.charAt(0).toUpperCase() + kata.slice(1))
    .join(' ');
}
