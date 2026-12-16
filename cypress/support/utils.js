// Fungsi bantu yang bisa di-import oleh file tes.

let urutan = 0;

// Employee ID unik, maksimal 10 karakter (batas OrangeHRM).
// Gabungan waktu sekarang + nomor urut, supaya dua ID yang dibuat
// dalam milidetik yang sama tetap berbeda.
export function employeeIdUnik() {
  urutan = (urutan + 1) % 100;
  return String(Date.now()).slice(-8) + String(urutan).padStart(2, '0');
}
