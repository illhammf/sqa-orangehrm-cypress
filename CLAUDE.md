# CLAUDE.md

Panduan kerja untuk Claude Code di repo `sqa-orangehrm-cypress`.

## 1. Aturan wajib

1. **JANGAN commit dan JANGAN push**, lewat cara apa pun (`git`, `gh`, MCP GitHub, atau skrip). Ilham yang melakukannya sendiri. Jangan menawarkan untuk melakukannya.
   - Boleh: `git status`, `git diff`, `git log`, `git show`.
   - Jangan jalankan perintah yang membuang perubahan atau mengubah riwayat: `reset`, `clean`, `restore`, `checkout -- <file>`, `rebase`, `merge`, `stash`.
   - Setelah selesai, sebutkan file yang berubah dan **sarankan** satu pesan commit sebagai teks.
2. **JANGAN mengarang hasil.** Status PASS/FAIL, angka, bug, dan screenshot harus berasal dari eksekusi nyata. Kalau tes belum dijalankan, tulis `Not Executed`.
3. **JANGAN mengubah tes merah menjadi hijau** dengan melonggarkan assertion, memakai `.skip`, atau menghapus tes. Di proyek ini, merah bisa berarti bug aplikasi (lihat bagian 6).
4. **JANGAN menyentuh data orang lain di situs demo.** Hapus atau ubah hanya karyawan yang dibuat oleh tes itu sendiri. Jangan mengubah akun Admin.
5. **Tanya dulu** sebelum: menghapus file, menambah dependency, mengubah `cypress.config.js`, atau mengganti nama file/ID test case yang sudah ada.

## 2. Tentang proyek

- **Tugas:** proyek kelompok mata kuliah Software Quality Assurance (CR001), Universitas Esa Unggul.
- **Judul:** Pengujian Regresi Otomatis Fungsi Create, Read, Update, Delete (CRUD) pada Sistem Manajemen SDM Menggunakan Cypress.
- **Tim:** Kelompok **1**, mengambil studi kasus **nomor 10**. Jangan menulis "Kelompok 10".
- **Target uji:** OrangeHRM Open Source Demo, `https://opensource-demo.orangehrmlive.com`. Kita menguji aplikasi ini, bukan mengembangkannya, jadi bug-nya dilaporkan dan tidak diperbaiki.
- **Output wajib dosen:** kode `.cy.js`, screenshot assertion yang sukses, dan rekaman video Cypress.

| Area | Penanggung jawab | File positif | File negatif |
|---|---|---|---|
| Login | Adelia Rizky Cantika | `3-orangehrm-login` | `8-orangehrm-login-negative` |
| Create | Dafa Rafi Nur Wansyah | `4-orangehrm-create` | `9-orangehrm-create-negative` |
| Read | Muhammad Aditya | `5-orangehrm-read` | `10-orangehrm-read-negative` |
| Update | Angga Aditya Nugraha | `6-orangehrm-update` | `11-orangehrm-update-negative` |
| Delete | Saelendra Farell Syahbana | `7-orangehrm-delete` | `12-orangehrm-delete-negative` |
| Koordinator & otomatisasi | Ilham Firmansyah | konfigurasi, `support/`, integrasi | dokumentasi |

## 3. Peta repo

| Lokasi | Isi |
|---|---|
| `cypress/e2e/3-` s.d. `12-*.cy.js` | Tes buatan kelompok |
| `cypress/e2e/1-getting-started/`, `2-advanced-examples/` | Contoh bawaan Cypress. Jangan diubah dan jangan dihitung sebagai hasil kelompok |
| `cypress/support/commands.js` | Custom command bersama |
| `cypress/support/utils.js` | `employeeIdUnik()` |
| `docs/laporan-hasil-pengujian.md` | **Sumber utama** status tes dan daftar bug |
| `docs/screenshots/` | Bukti visual yang dipakai README |
| `README.md` | Dokumentasi utama |
| `installation/README.md` | Panduan instalasi untuk anggota |

## 4. Perintah

Lingkungan: Windows, PowerShell 5.1, Node.js 24, Cypress 16. PowerShell 5.1 tidak mengenal `&&`, jadi jalankan perintah satu per satu.

```powershell
npm install
npm run cy:open          # Cypress Runner (tampilan)
npm test                 # semua tes kelompok, file 3-12
npm run test:positif     # file 3-7
npm run test:negatif     # file 8-12

# Satu file saja (utamakan ini saat mengembangkan)
npx cypress run --browser edge --spec "cypress/e2e/9-orangehrm-create-negative.cy.js"
```

- Jangan pakai `npx cypress run` tanpa `--spec`, karena contoh bawaan Cypress ikut berjalan.
- Di Edge, jalankan **satu file per perintah**. Cypress 16.2.1 crash di Edge 159 (`Error: * is not a valid URL`) begitu berpindah ke file kedua, jadi `npm test -- --browser edge` tidak bisa selesai. `npm test` tanpa `--browser` memakai Electron dan tidak terdampak. Kalau perlu video semua file di Edge, jalankan per file dengan `--config video=true,trashAssetsBeforeRuns=false` supaya video file sebelumnya tidak terhapus. Rinciannya ada di laporan bagian 7.2.
- Run lengkap butuh sekitar 12 menit atau lebih, karena koneksi sering lambat. Jalankan file yang berubah dulu. Run lengkap hanya kalau diminta atau kalau `support/` maupun konfigurasi berubah.
- `npm test` berakhir dengan exit code bukan 0 selama bug yang diketahui masih ada. Itu wajar.
- Pola di `package.json` hanya mencakup file 3-12. Kalau menambah file 13 dan seterusnya, perbarui juga skripnya.

## 5. Konvensi menulis tes

**Penamaan**
- ID positif: `TC-<AREA>-001`. ID negatif: `TC-<AREA>-N01`, lanjutkan nomor terakhir di area itu.
- Judul `it()` diawali ID dan menyebut perilaku yang **seharusnya**, contoh: `TC-CREATE-N02 - Nama yang hanya berisi spasi harus ditolak`.
- Nama data, komentar, dan dokumentasi memakai bahasa Indonesia. Istilah teknis tetap bahasa Inggris.

**Data tes**
- Setiap tes menyiapkan datanya sendiri dan tidak bergantung pada tes lain atau urutan file.
- Jangan memakai Employee ID tetap untuk mencari karyawan. Pakai `employeeIdUnik()`, karena ID maksimal 10 karakter dan situs demo rutin di-reset.
- Siapkan data dengan `cy.buatKaryawanApi()`, lalu bersihkan di `after()` dengan `cy.hapusKaryawanByEmployeeId()`.
- Fitur yang sedang diuji tetap dijalankan lewat UI. API hanya untuk menyiapkan, memverifikasi, dan membersihkan data.

**Custom command yang tersedia**
`cy.login()`, `cy.buatKaryawanApi(data)`, `cy.hapusKaryawanByEmployeeId([id])`, `cy.inputEmployeeId()`, `cy.pesanErrorField(label)`, `cy.tungguFormSiap()`. Pakai ini sebelum membuat yang baru. `cy.tungguFormSiap()` menunggu data form terisi lalu `.oxd-form-loader` hilang (maksimal 60 detik). Panggil sebelum mengetik di form atau memeriksa nilainya, terutama setelah `cy.visit()` atau `cy.reload()`. Untuk menguji fitur login, isi form-nya langsung dan jangan memakai `cy.login()`, karena sesinya disimpan oleh `cy.session`.

**Selector dan menunggu**
- Input Employee Id tidak punya atribut `name`. Pakai `cy.inputEmployeeId()`.
- Cari dialog hapus lewat teks `Are you Sure?` dan `Yes, Delete`. Jangan memakai `.oxd-dialog-container`, karena sudah terbukti tidak cocok.
- Jangan memakai `cy.wait(<angka>)`. Tunggu elemen, URL, atau alias `cy.intercept()`.
- Daftarkan `cy.intercept()` **sebelum** aksi yang memicu request.
- Untuk membuktikan data tersimpan, pakai `cy.reload()` atau cek lewat API. Jangan hanya mengandalkan nilai di layar.
- Abaikan `uncaught:exception` hanya di tes yang memerlukannya, dan jangan secara global.

**Cakupan keamanan:** hanya cek ringan yang sudah ada (input XSS/SQL Injection sederhana dan 5x login salah). Jangan membuat brute force, load test, atau pentest, karena situs demo dipakai bersama.

## 6. Tes merah dan bug yang sudah diketahui

Hasil 17 Desember 2026 (Microsoft Edge 159, OrangeHRM OS 5.9.1): 33 tes, 28 PASS, 5 FAIL. Lima tes ini **memang diharapkan merah**:

| Tes | Bug | Severity | Priority |
|---|---|---|---|
| TC-LOGIN-N08 | BUG-01: tidak ada pembatasan percobaan login | High | P1 |
| TC-UPDATE-N06 | BUG-02: Employee ID bisa ganda lewat halaman edit | High | P1 |
| TC-UPDATE-N04 | BUG-03: tanggal lahir di masa depan diterima | Medium | P2 |
| TC-CREATE-N05 | BUG-04: nama berisi angka/simbol saja diterima | Low | P3 |
| TC-READ-N02 | BUG-05: spasi di pencarian ID tidak dirapikan | Low | P3 |

BUG-02 hanya muncul kalau situs demo berisi lebih dari 50 karyawan. Tepat setelah situs di-reset, TC-UPDATE-N06 berhenti di pesan `PRASYARAT: ...`. Catat sebagai Blocked, bukan PASS dan bukan bug.

Kalau ada tes merah **di luar** daftar ini, atau salah satu tes di atas menjadi hijau:

1. Baca pesan error, screenshot di `cypress/screenshots/`, dan respons API-nya.
2. Tentukan penyebabnya: aplikasi, kode tes, data yang hilang, atau koneksi.
3. Jalankan ulang file itu untuk memastikan hasilnya konsisten.
4. Kalau aplikasi yang salah, catat sebagai bug. Kalau tes atau lingkungannya, perbaiki dan catat di bagian "Kendala" laporan.

Jangan menyebut sesuatu sebagai bug sebelum langkah 2 dan 3 selesai.

## 7. Istilah di laporan

| Istilah | Nilai | Artinya |
|---|---|---|
| Status eksekusi | Executed / Not Executed / Blocked | Apakah tes sudah dijalankan |
| Hasil | PASS / FAIL | Apakah perilaku aplikasi sesuai harapan |
| Severity | Critical / High / Medium / Low | Seberapa parah dampaknya |
| Priority | P1 / P2 / P3 | Seberapa cepat harus diperbaiki |

"Executed" adalah status eksekusi, **bukan** tingkat keparahan. Severity dan Priority diisi hanya untuk tes yang FAIL karena bug, beserta alasannya.

## 8. Alur kerja

1. **Pahami.** Baca file terkait dulu. Kalau permintaan ambigu dan pilihannya mengubah hasil, tanyakan.
2. **Rencanakan.** Untuk perubahan di lebih dari dua file, jelaskan rencananya singkat dan tunggu persetujuan.
3. **Kerjakan** perubahan sekecil mungkin. Jangan merapikan kode yang tidak diminta.
4. **Jalankan** file tes yang berubah dan laporkan hasil aslinya.
5. **Sinkronkan dokumentasi** kalau jumlah, status, atau perilaku tes berubah:
   - `docs/laporan-hasil-pengujian.md`: ringkasan, tabel test case, daftar bug, tanggal, dan browser yang dipakai.
   - `README.md`: cakupan, struktur folder, rekap, dan potongan kode.
   - Bagian 6 file ini, kalau daftar bug berubah.
6. **Tutup** dengan ringkasan: apa yang berubah, hasil tes, yang belum diuji, dan saran pesan commit. Lalu berhenti, tanpa commit.

## 9. Cara berkomunikasi

- Pakai bahasa Indonesia yang jelas dan langsung ke inti.
- Jelaskan **alasan** di balik perubahan, karena Ilham dan timnya harus bisa mempertanggungjawabkannya saat presentasi.
- Kalau permintaan atau asumsi Ilham keliru secara teknis, koreksi beserta alasannya.
- Kalau tidak yakin atau tidak bisa memverifikasi, katakan terus terang.