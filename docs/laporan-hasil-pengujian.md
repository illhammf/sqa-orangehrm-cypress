# Laporan Hasil Pengujian – OrangeHRM (Positif & Negatif)

Dokumen ini mencatat **alur kerja pengujian**, **status setiap test case**, dan **temuan bug** beserta tingkat **Severity** dan **Priority**-nya.

| Informasi | Keterangan |
|---|---|
| Aplikasi yang diuji | OrangeHRM OS 5.9.1 (situs demo publik `opensource-demo.orangehrmlive.com`; versi dicek dari footer halaman login pada 17 Desember 2026) |
| Modul | Login dan PIM (Create, Read, Update, Delete data karyawan) |
| Tools | Cypress 16.2.1, browser Microsoft Edge 159 (headless) dengan rekaman video (daftar video di bagian 7.3), Node.js 24 |
| Tanggal eksekusi | 17 Desember 2026 (run sebelumnya: 16 Desember 2026 dengan Electron, lihat bagian 7.1) |
| Sumber hasil | Setiap file dijalankan sebagai proses Cypress terpisah di Edge, karena Cypress crash saat berpindah file dalam satu proses (lihat bagian 7.2). File 3–7, 9, 10, dan 12: run pukul 09.39–09.52 WIB. File 8: dijalankan ulang pukul 20.14–20.22 WIB setelah perbaikan kode tes, dua kali dengan hasil yang sama. File 4, 6, 9, dan 11: dijalankan ulang pukul 21.05–21.16 WIB setelah penambahan `cy.tungguFormSiap()` (lihat bagian 7.2); file 9 dua kali dengan hasil yang sama. Run tambahan pukul 21.21–23.11 WIB hanya untuk memeriksa dan merekam ulang video; hasilnya dicatat sebagai riwayat di bagian 7.3 dan tidak mengubah hasil resmi. |
| Kelompok | Kelompok 1 – Software Quality Assurance (CR001) |

---

## 1. Ringkasan Hasil

| Jenis tes | Jumlah | PASS | FAIL | Blocked |
|---|---|---|---|---|
| Tes positif (alur normal, file 3–7) | 5 | 5 | 0 | 0 |
| Tes negatif & kasus tepi (file 8–12) | 28 | 23 | 5 | 0 |
| **Total** | **33** | **28** | **5** | **0** |

**Kesimpulannya:**

- **Fungsi utama berjalan baik.** Semua alur normal (Login, Create, Read, Update, Delete) lulus.
- **Perlindungan dasar sudah ada.** Input wajib, batas panjang karakter, ID ganda saat membuat karyawan, XSS, SQL Injection, dan akses tanpa login semuanya ditangani dengan benar.
- **Ditemukan 5 bug:** 2 High, 1 Medium, dan 2 Low. Kelemahan terbesarnya ada di **keamanan login** (tidak ada pembatasan percobaan login) dan **keutuhan data** (Employee ID bisa ganda, tanggal lahir di masa depan diterima).
- Semua tes sudah **Executed** pada run 17 Desember 2026. Di run ini, dua tes (TC-LOGIN-N08 dan TC-UPDATE-N06) sempat **PASS palsu** karena kelemahan kode tesnya, bukan karena bug-nya hilang. Keduanya sudah diperbaiki dan sekarang konsisten FAIL karena bug (lihat bagian 7.2).
- Pada run 16 Desember 2026, satu tes (TC-UPDATE-N03) sempat **Blocked** karena koneksi internet turun ke ±3,5 KB/s, lalu dijalankan ulang setelah koneksi membaik.
- Pada run tambahan pukul 22.43 (untuk rekaman video), TC-UPDATE-N06 **Blocked** karena situs demo baru di-reset sehingga prasyaratnya (lebih dari 50 karyawan) tidak terpenuhi. Ini dicatat sebagai riwayat. Hasil resmi tetap 33 tes: 28 PASS, 5 FAIL (lihat bagian 7.3).
- Rekaman video: 9 dari 10 file punya video yang lengkap, semuanya dari Edge. Video lengkap untuk file 12 belum ada, karena rekaman ulangnya gagal login saat server situs demo sedang lambat (lihat bagian 7.3).

---

## 2. Alur Kerja Pengujian (Workflow)

```mermaid
flowchart TD
    A[1. Tentukan skenario<br/>positif & negatif] --> B[2. Tulis tes Cypress<br/>berisi perilaku yang SEHARUSNYA]
    B --> C[3. Jalankan tes]
    C --> D{Hasil?}
    D -- PASS --> E[Catat PASS]
    D -- FAIL --> F[4. Analisis penyebab<br/>screenshot, log, request API]
    F --> G{Penyebabnya?}
    G -- Aplikasi salah --> H[5. Catat sebagai BUG<br/>+ Severity + Priority]
    G -- Tes salah / data / koneksi --> I[Perbaiki tes atau lingkungan]
    I --> C
    H --> J[6. Verifikasi ulang bug<br/>pastikan bisa diulang]
    J --> K[7. Masukkan ke laporan]
    E --> K
```

Penjelasan tiap langkah:

1. **Tentukan skenario.** Untuk setiap fitur dibuat skenario "benar" (positif) dan "salah" (negatif). Contoh skenario salah: password salah, nama kosong, ID ganda, tanggal tidak masuk akal.
2. **Tulis tes berisi perilaku yang seharusnya.** Contohnya: "nama yang hanya berisi spasi **harus ditolak**". Kalau aplikasinya ternyata menerima, tes akan **merah (FAIL)**, dan merah artinya bug ditemukan.
3. **Jalankan tes** dengan Cypress.
4. **Analisis setiap FAIL.** Tidak semua tes merah berarti bug. Penyebabnya bisa juga tes yang salah, data tes yang hilang, atau koneksi yang lambat (lihat bagian 7).
5. **Catat bug** lengkap dengan Severity dan Priority.
6. **Verifikasi ulang** supaya bug benar-benar bisa diulang, bukan kebetulan.
7. **Masukkan ke laporan** ini.

---

## 3. Penjelasan Istilah: Status, Severity, dan Priority

### 3.1 Status Eksekusi (apakah tes sudah dijalankan?)

| Status | Arti |
|---|---|
| **Executed** | Tes sudah dijalankan dan punya hasil (PASS atau FAIL). |
| **Not Executed** | Tes sudah dibuat tetapi belum dijalankan. |
| **Blocked** | Tes tidak bisa dijalankan karena ada penghalang di luar tes itu sendiri, misalnya koneksi putus, server mati, atau fitur lain yang dibutuhkan rusak. |

> **Catatan soal "Execute":** "Execute/Executed" adalah **status eksekusi** (sudah dijalankan atau belum), **bukan** tingkat keparahan. Tingkat keparahan yang berada **di atas High** namanya **Critical**. Keduanya dijelaskan di dokumen ini.

### 3.2 Hasil Tes

| Hasil | Arti |
|---|---|
| **PASS** | Aplikasi berperilaku sesuai yang seharusnya. |
| **FAIL** | Aplikasi tidak berperilaku sesuai yang seharusnya, sehingga dicatat sebagai bug setelah dianalisis. |

### 3.3 Severity (seberapa PARAH dampaknya)

Severity menilai **dampak teknis** bug terhadap sistem dan data.

| Severity | Arti | Contoh |
|---|---|---|
| **Critical** | Sistem tidak bisa dipakai, data hilang/bocor, atau ada celah keamanan yang mudah dimanfaatkan. Tidak ada jalan pintas (workaround). | Semua user tidak bisa login; SQL Injection membocorkan seluruh data karyawan. *(Sudah diuji, tidak ditemukan.)* |
| **High** | Fungsi penting salah atau ada celah keamanan nyata, tetapi sistem masih bisa dipakai. | Password Admin bisa ditebak terus tanpa diblokir; dua karyawan bisa punya Employee ID yang sama. |
| **Medium** | Hasilnya salah atau data jadi tidak valid, tetapi ada cara mengakalinya dan dampaknya terbatas. | Tanggal lahir tahun 2099 diterima. |
| **Low** | Masalah kecil: tampilan, kenyamanan, atau kerapian data. | Pencarian gagal hanya karena ada spasi di depan ID. |

### 3.4 Priority (seberapa CEPAT harus diperbaiki)

Priority menilai **urutan perbaikan** dari sisi bisnis: seberapa sering bug terjadi, siapa yang terkena, dan seberapa besar risikonya.

| Priority | Arti |
|---|---|
| **P1 – Segera** | Diperbaiki secepatnya, sebelum rilis berikutnya. |
| **P2 – Tinggi** | Diperbaiki di rilis terdekat. |
| **P3 – Normal** | Diperbaiki kalau sempat, masuk daftar antrean (backlog). |

### 3.5 Kenapa Severity dan Priority dipisah?

Karena **parah belum tentu mendesak, dan mendesak belum tentu parah**. Contohnya:

- Aplikasi crash saat membuat laporan tahunan yang hanya dipakai sekali setahun = Severity **High** (fiturnya tidak bisa dipakai sama sekali), tetapi Priority bisa **P2**, karena laporannya baru dibutuhkan beberapa bulan lagi.
- Salah ketik nama perusahaan di halaman login = Severity **Low** (cuma tulisan), tetapi bisa jadi Priority **P1**, karena dilihat semua orang dan memalukan.
- Di proyek ini: **BUG-01** dan **BUG-02** sama-sama **High** dan **P1** (parah sekaligus mendesak). **BUG-03** **Medium** dan **P2**.

---

## 4. Hasil Setiap Test Case

Hasil di bawah berasal dari run 17 Desember 2026 (Microsoft Edge 159, OrangeHRM OS 5.9.1).

Keterangan kolom: **Eksekusi** = status eksekusi, **Hasil** = PASS/FAIL. Severity dan Priority hanya diisi untuk tes yang FAIL (bug).

### 4.1 Tes Positif (alur normal)

| ID | Skenario | Hasil yang diharapkan | Eksekusi | Hasil |
|---|---|---|---|---|
| TC-LOGIN-001 | Login dengan akun valid | Masuk ke Dashboard | Executed | ✅ PASS |
| TC-CREATE-001 | Menambah karyawan baru | Data tersimpan dan tampil di Personal Details | Executed | ✅ PASS |
| TC-READ-001 | Mencari karyawan berdasarkan Employee ID | Data ditemukan | Executed | ✅ PASS |
| TC-UPDATE-001 | Mengubah Middle Name | Nilai baru tetap ada setelah reload | Executed | ✅ PASS |
| TC-DELETE-001 | Menghapus karyawan | Data tidak ditemukan lagi | Executed | ✅ PASS |

### 4.2 Login – Negatif (Login Tester: Adelia Rizky Cantika) · file `8-orangehrm-login-negative.cy.js`

| ID | Skenario | Hasil yang diharapkan | Hasil aktual | Eksekusi | Hasil | Severity | Priority |
|---|---|---|---|---|---|---|---|
| TC-LOGIN-N01 | Password salah | Ditolak, muncul "Invalid credentials" | Sesuai | Executed | ✅ PASS | – | – |
| TC-LOGIN-N02 | Username tidak terdaftar | Ditolak, muncul "Invalid credentials" | Sesuai | Executed | ✅ PASS | – | – |
| TC-LOGIN-N03 | Username & password kosong | Muncul "Required" di kedua kolom | Sesuai | Executed | ✅ PASS | – | – |
| TC-LOGIN-N04 | Password huruf besar ("ADMIN123") | Ditolak (case-sensitive) | Sesuai | Executed | ✅ PASS | – | – |
| TC-LOGIN-N05 | Buka Dashboard tanpa login | Diarahkan ke halaman login | Sesuai | Executed | ✅ PASS | – | – |
| TC-LOGIN-N06 | Buka Dashboard setelah logout | Diarahkan ke halaman login | Sesuai | Executed | ✅ PASS | – | – |
| TC-LOGIN-N07 | Password disamarkan saat diketik | Kolom bertipe `password` | Sesuai | Executed | ✅ PASS | – | – |
| TC-LOGIN-N08 | 5x password salah, lalu password benar | Akun diblokir sementara / ada peringatan | **Langsung masuk Dashboard, tidak ada pembatasan** | Executed | ❌ FAIL | **High** | **P1** |

### 4.3 Create – Negatif (Create Tester: Dafa Rafi Nur Wansyah) · file `9-orangehrm-create-negative.cy.js`

| ID | Skenario | Hasil yang diharapkan | Hasil aktual | Eksekusi | Hasil | Severity | Priority |
|---|---|---|---|---|---|---|---|
| TC-CREATE-N01 | First & Last Name kosong | Muncul "Required" | Sesuai | Executed | ✅ PASS | – | – |
| TC-CREATE-N02 | Nama hanya berisi spasi | Ditolak "Required" | Sesuai | Executed | ✅ PASS | – | – |
| TC-CREATE-N03 | First Name 31 karakter | "Should not exceed 30 characters" | Sesuai | Executed | ✅ PASS | – | – |
| TC-CREATE-N04 | Employee ID sudah dipakai | "Employee Id already exists" | Sesuai | Executed | ✅ PASS | – | – |
| TC-CREATE-N05 | Nama "12345" / "@#$%^&*" | Ditolak | **Tersimpan sebagai karyawan baru** | Executed | ❌ FAIL | **Low** | **P3** |
| TC-CREATE-N06 | Nama berisi kode `<img src=x onerror=alert(1)>` (XSS) | Tampil sebagai teks biasa, script tidak jalan | Sesuai | Executed | ✅ PASS | – | – |
| TC-CREATE-N07 | Employee ID 11 karakter | "Should not exceed 10 characters" | Sesuai | Executed | ✅ PASS | – | – |
| TC-CREATE-N08 | ID dipakai admin lain saat form sudah terbuka | Server tetap menolak ID ganda | Sesuai (server menolak) | Executed | ✅ PASS | – | – |

### 4.4 Read – Negatif (Read Tester: Muhammad Aditya) · file `10-orangehrm-read-negative.cy.js`

| ID | Skenario | Hasil yang diharapkan | Hasil aktual | Eksekusi | Hasil | Severity | Priority |
|---|---|---|---|---|---|---|---|
| TC-READ-N01 | Cari Employee ID yang tidak ada | "No Records Found" | Sesuai | Executed | ✅ PASS | – | – |
| TC-READ-N02 | Cari ID dengan spasi di depan/belakang | Karyawan tetap ditemukan | **Tidak ditemukan; server menolak (422), muncul toast "Invalid Parameter"** | Executed | ❌ FAIL | **Low** | **P3** |
| TC-READ-N03 | Input SQL Injection `' OR '1'='1` | Tidak ada data yang bocor | Sesuai (server menolak dengan 422, 0 data) | Executed | ✅ PASS | – | – |
| TC-READ-N04 | Input ID tidak valid | Ada pesan ke pengguna | Sesuai (toast "Invalid Parameter"), lihat OBS-01 | Executed | ✅ PASS | – | – |

### 4.5 Update – Negatif (Update Tester: Angga Aditya Nugraha) · file `11-orangehrm-update-negative.cy.js`

| ID | Skenario | Hasil yang diharapkan | Hasil aktual | Eksekusi | Hasil | Severity | Priority |
|---|---|---|---|---|---|---|---|
| TC-UPDATE-N01 | Kosongkan First Name lalu Save | Ditolak "Required", data lama tetap | Sesuai | Executed | ✅ PASS | – | – |
| TC-UPDATE-N02 | First Name 31 karakter | "Should not exceed 30 characters" | Sesuai | Executed | ✅ PASS | – | – |
| TC-UPDATE-N03 | Ganti Employee ID ke ID karyawan lain yang termasuk 50 data pertama | "Employee Id already exists" | Sesuai | Executed | ✅ PASS | – | – |
| TC-UPDATE-N04 | Tanggal lahir 15-01-2099 | Ditolak | **Tersimpan (server menjawab 200)** | Executed | ❌ FAIL | **Medium** | **P2** |
| TC-UPDATE-N05 | Ubah data, pindah halaman tanpa Save | Data tidak berubah | Sesuai | Executed | ✅ PASS | – | – |
| TC-UPDATE-N06 | Ganti Employee ID ke ID karyawan yang baru dibuat (nama belakang `ZzzIdBaru`, dipastikan lewat API berada di luar 50 data pertama) | Ditolak, ID tetap unik | **Tersimpan, 2 karyawan memakai ID yang sama** | Executed | ❌ FAIL | **High** | **P1** |

### 4.6 Delete – Negatif (Delete Tester: Saelendra Farell Syahbana) · file `12-orangehrm-delete-negative.cy.js`

| ID | Skenario | Hasil yang diharapkan | Hasil aktual | Eksekusi | Hasil | Severity | Priority |
|---|---|---|---|---|---|---|---|
| TC-DELETE-N01 | Klik "No, Cancel" di dialog hapus | Data tidak terhapus | Sesuai | Executed | ✅ PASS | – | – |
| TC-DELETE-N02 | Buka URL karyawan yang sudah dihapus | Data tidak ditampilkan | Sesuai ("No Records Found") | Executed | ✅ PASS | – | – |

---

## 5. Daftar Bug yang Ditemukan

Diurutkan dari yang paling parah.

### BUG-01 – Tidak ada pembatasan percobaan login (brute force) · High · P1

| | |
|---|---|
| Test case | TC-LOGIN-N08 |
| Langkah | 1) Login sebagai `Admin` dengan password salah 5 kali berturut-turut. 2) Login dengan password benar. |
| Seharusnya | Setelah beberapa kali gagal, akun dikunci sementara, atau muncul CAPTCHA/peringatan (rekomendasi OWASP). |
| Kenyataan | Tidak ada pembatasan sama sekali. Percobaan ke-6 langsung masuk ke Dashboard. Dikonfirmasi ulang 17 Desember 2026 di Edge (screenshot kegagalan menampilkan Dashboard yang terbuka) dan lewat request langsung ke server (percobaan ke-6 diarahkan ke `/dashboard/index`). |
| Dampak | Orang jahat bisa menebak password Admin terus-menerus dengan program otomatis. Kalau berhasil, seluruh data karyawan bisa diakses. |
| Kenapa P1 | Menyangkut akun Admin dan keamanan seluruh data. |
| Saran perbaikan | Kunci akun sementara (misalnya 15 menit) setelah 5x gagal, atau tambahkan CAPTCHA. |

### BUG-02 – Employee ID bisa ganda lewat halaman edit · High · P1

| | |
|---|---|
| Test case | TC-UPDATE-N06 (pembanding: TC-UPDATE-N03 dan TC-CREATE-N08 lulus) |
| Langkah | 1) Buat karyawan A dengan Employee ID `X`. 2) Buka halaman edit (Personal Details) karyawan B. 3) Ganti Employee ID karyawan B menjadi `X`, lalu Save. |
| Seharusnya | Ditolak dengan pesan "Employee Id already exists". |
| Kenyataan | Tersimpan (server menjawab 200). **Dua karyawan memiliki Employee ID yang sama.** Diverifikasi lewat API: ada 2 pemilik untuk ID yang sama. Dikonfirmasi ulang 17 Desember 2026: request `PUT /api/v2/pim/employees/{empNumber}/personal-details` dengan ID milik karyawan lain dijawab 200, dan ID itu lalu dimiliki 2 karyawan. |
| Penyebab | Halaman edit hanya memuat **50 karyawan pertama**, diurutkan berdasarkan nama belakang (`GET /api/v2/pim/employees`; saat diuji: 50 dari 181 pada 16 Desember, 50 dari 146 pada 17 Desember), dan mengecek ID ganda hanya terhadap 50 data itu, di browser. Server **tidak mengecek ulang** saat menyimpan perubahan. Jadi ID milik karyawan ke-51 dan seterusnya lolos. Bandingkan: <br>• ID milik salah satu dari 50 karyawan itu → ditolak dengan benar (TC-UPDATE-N03 PASS). <br>• **Add Employee** → server tetap menolak ID ganda (TC-CREATE-N08 PASS). |
| Dampak | Employee ID seharusnya unik. Kalau ganda, pencarian, laporan, dan proses lain (gaji, cuti) bisa tertukar antar karyawan. Terjadi di perusahaan mana pun yang punya lebih dari 50 karyawan. |
| Kenapa P1 | Mudah terjadi dalam pemakaian normal, tanpa perlu niat jahat, dan merusak data inti. |
| Saran perbaikan | Server wajib mengecek keunikan Employee ID setiap kali data diubah, sama seperti saat membuat karyawan baru. |

### BUG-03 – Tanggal lahir di masa depan diterima · Medium · P2

| | |
|---|---|
| Test case | TC-UPDATE-N04 |
| Langkah | Buka Personal Details karyawan, isi Date of Birth `2099-15-01` (format aplikasi yyyy-dd-mm = 15 Januari 2099), lalu Save. |
| Seharusnya | Ditolak, karena orang yang belum lahir tidak mungkin menjadi karyawan. |
| Kenyataan | Tersimpan. Setelah reload, nilainya tetap `2099-15-01`. |
| Dampak | Perhitungan umur, laporan, dan aturan berbasis umur (pensiun, tunjangan) menjadi salah. |
| Saran perbaikan | Validasi: tanggal lahir tidak boleh lebih dari hari ini (dan sebaiknya ada batas umur minimal). |

### BUG-04 – Nama karyawan boleh berisi angka/simbol saja · Low · P3

| | |
|---|---|
| Test case | TC-CREATE-N05 |
| Langkah | Add Employee: First Name `12345`, Last Name `@#$%^&*`, lalu Save. |
| Seharusnya | Ditolak, karena itu bukan nama orang. |
| Kenyataan | Tersimpan sebagai karyawan baru. |
| Dampak | Kualitas data buruk dan data salah ketik sulit dicari. Tidak merusak fungsi lain. |
| Catatan | Validasi harus hati-hati, karena nama asli bisa mengandung tanda `'`, `-`, atau `.` (misalnya O'Brien). Yang perlu ditolak adalah nama yang **hanya** berisi angka/simbol. |

### BUG-05 – Spasi di kolom pencarian Employee ID tidak dirapikan · Low · P3

| | |
|---|---|
| Test case | TC-READ-N02 |
| Langkah | Employee List: ketik Employee ID yang ada, dengan spasi di depan dan belakang, lalu Search. |
| Seharusnya | Spasi dibuang otomatis dan karyawan ditemukan. |
| Kenyataan | Server menolak (422), muncul toast "Invalid Parameter", dan karyawan tidak ditemukan. |
| Dampak | Pengguna yang menyalin-tempel ID (sering ikut spasi) mengira datanya tidak ada. Bisa diakali dengan menghapus spasi. |

---

## 6. Observasi Lain (bukan bagian dari test case)

Hal-hal ini terlihat selama pengujian tetapi tidak diuji secara khusus, jadi tidak dihitung sebagai FAIL.

| ID | Observasi | Severity (perkiraan) |
|---|---|---|
| OBS-01 | Setelah pencarian dengan input tidak valid, pesannya teknis ("Invalid Parameter") dan cepat hilang. Sementara itu tulisan jumlah data lama, misalnya "(258) Records Found", tetap tampil di atas tabel yang kosong, sehingga membingungkan. | Low |
| OBS-02 | Saat logout ketika widget Dashboard masih memuat, aplikasi melempar error JavaScript yang tidak tertangani (`Cannot read properties of undefined (reading 'response')`). Pengguna tidak melihatnya, tapi ini tanda penanganan error yang kurang rapi. | Low |
| OBS-03 | Saat koneksi lambat, Dashboard sempat menampilkan beberapa toast "Unexpected Error!" sekaligus tanpa penjelasan. Terlihat sekali, belum bisa diulang secara pasti. | Low |
| OBS-04 | Server mengirim file JavaScript ±3 MB **tanpa kompresi** (gzip) dan tanpa aturan cache. Pada koneksi lambat, halaman pertama bisa butuh beberapa menit. *(Performance testing di luar ruang lingkup.)* | Low |
| OBS-05 | Situs demo dipakai bersama banyak orang dan rutin di-reset. Selama pengujian, nama tampilan Admin dan warna tema sempat diubah orang lain, dan jumlah karyawan terus berubah (sekitar 140–260; 146 pada 17 Desember 2026). Karena itu semua tes membuat datanya sendiri dan menghapusnya lagi setelah selesai. | Catatan lingkungan |

---

## 7. Kendala Selama Pengujian: FAIL Tidak Selalu Berarti Bug

Pelajaran terpenting dari proses ini: **setiap tes merah harus dianalisis dulu sebelum disebut bug.** Hal yang sama berlaku untuk tes yang tiba-tiba hijau: hijau belum tentu berarti bug-nya sudah hilang.

### 7.1 Run 16 Desember 2026 (Electron)

| Kejadian | Penyebab sebenarnya | Penanganan |
|---|---|---|
| Run pertama: 4 dari 5 tes positif FAIL | (a) Halaman tidak selesai dimuat dalam 60 detik karena koneksi lambat (±36 KB/s); (b) Read & Update memakai Employee ID tetap (`4325965526`) yang sudah hilang saat situs demo di-reset. | (a) `pageLoadTimeout` dinaikkan ke 5 menit; (b) tes Read & Update sekarang membuat datanya sendiri. **Bukan bug aplikasi.** |
| TC-UPDATE-N03 kadang PASS, kadang FAIL | Setelah diselidiki lewat request API: halaman edit hanya mengecek ID ganda terhadap 50 karyawan pertama. Saat situs demo baru di-reset (karyawannya masih sedikit) tes lulus; setelah karyawannya lebih dari 50, ID ganda lolos. | Dipecah jadi dua tes yang hasilnya pasti: N03 (ID di dalam 50 data pertama → PASS) dan **N06 (ID di luar 50 data → FAIL, BUG-02)**. |
| TC-UPDATE-N03 sempat **Blocked** | Koneksi internet turun ke ±3,5 KB/s, sehingga halaman tidak termuat dalam 5 menit dan tes tidak bisa dijalankan. | Dijalankan ulang setelah koneksi membaik. |
| TC-READ-N03 awalnya FAIL | Tes mengharapkan tulisan "No Records Found", padahal server menolak dengan 422 (aman, tidak ada data bocor). | Dipecah: N03 mengecek keamanan langsung di respons server (PASS), N04 mengecek pesan ke pengguna. **Bukan celah SQL Injection.** |
| TC-LOGIN-N06 awalnya FAIL | Error JavaScript milik aplikasi (OBS-02) menghentikan tes sebelum pengecekan utama. | Error aplikasi dicatat sebagai observasi, lalu diabaikan di tes itu supaya pengecekan utamanya tetap jalan. Hasilnya PASS. |
| Browser Cypress crash di tengah run (file 12) | Gangguan pada alat uji ("CRI connection closed"). | File 12 dijalankan ulang terpisah, hasilnya PASS. |

### 7.2 Run 17 Desember 2026 (Microsoft Edge 159)

| Kejadian | Penyebab sebenarnya | Penanganan |
|---|---|---|
| `npm test -- --browser edge --config video=true` berhenti di file kedua dengan `Error: * is not a valid URL` | Error internal Cypress 16.2.1 saat membuka tab untuk file kedua di Edge 159. Sudah diuji: crash terjadi dengan maupun tanpa video, pada urutan 3→4 maupun 4→3, sedangkan Electron dengan file yang sama lulus 2/2, dan Edge dengan satu file per run lancar. Kode tes tidak ada di stack trace. **Bukan bug aplikasi dan bukan kesalahan tes.** | Setiap file dijalankan sebagai proses terpisah: `npx cypress run --browser edge --spec "<file>" --config video=true,trashAssetsBeforeRuns=false`. Pengaturan `trashAssetsBeforeRuns=false` menjaga video file sebelumnya supaya tidak terhapus. `cypress.config.js` tidak diubah. |
| TC-LOGIN-N08 sempat **PASS palsu**, lalu FAIL dengan error lain saat dijalankan ulang ("`cy.type()` failed because it targeted a disabled element") | Race condition di kode tes. Di dalam perulangan 5 kali password salah, pengecekan "Invalid credentials" bisa lolos karena alert dari percobaan *sebelumnya* masih tampil. Tes lalu mengetik saat halaman sedang dimuat ulang. Request langsung ke server membuktikan pembatasan login tetap tidak ada. | Setiap percobaan sekarang dimulai dari halaman login yang baru dibuka dan dipastikan tanpa alert. Assertion hasil akhirnya tidak diubah. Setelah perbaikan: **FAIL konsisten 2 dari 2 run** (BUG-01). |
| TC-UPDATE-N06 sempat **PASS** | Hasilnya bergantung pada data situs demo. Halaman edit memuat 50 karyawan pertama yang diurutkan berdasarkan nama belakang. Saat itu tepat 49 karyawan bernama belakang sebelum "IdBaru", jadi karyawan uji jatuh di posisi ke-50 dan ID gandanya tertangkap di browser. Request langsung ke server membuktikan ID ganda tetap diterima (2 pemilik). | Nama belakang karyawan uji diganti `ZzzIdBaru` supaya berada di urutan akhir. Ditambah prasyarat lewat API: karyawan itu tidak boleh termasuk 50 data yang dimuat halaman edit. Kalau situs demo berisi 50 karyawan atau kurang, tes berhenti di prasyarat dan dicatat **Blocked**, bukan PASS. Setelah perbaikan: **FAIL konsisten 2 dari 2 run** (BUG-02). |
| TC-CREATE-N07 FAIL saat file 9 dijalankan di Cypress Runner (`cypress open`, Edge, 20.56 WIB): "`cy.type()` failed because this element ... is being covered by another element: `<div class="oxd-form-loader">`" | Masalah sinkronisasi kode tes. `beforeEach` hanya menunggu Employee Id terisi otomatis, padahal overlay loader form (`.oxd-form-loader`) masih menutupi input First Name lebih dari 10 detik (`defaultCommandTimeout`) karena koneksi lambat. Setelah loader hilang, form bisa dipakai normal. **Bukan bug aplikasi.** | Ditambahkan custom command `cy.tungguFormSiap()`: menunggu data form terisi lebih dulu (supaya pengecekan tidak lolos sebelum loader sempat muncul), lalu menunggu semua `.oxd-form-loader` hilang, dengan batas 60 detik. Tanpa `{force: true}` dan tanpa `cy.wait(angka)`. Dipakai di `beforeEach` file 9, di `bukaPersonalDetails()` dan setelah `cy.reload()` pada TC-UPDATE-N04 (file 11), serta sebelum verifikasi data dan di akhir tes file 4 dan 6. Assertion hasil tidak diubah. Run ulang di Edge (21.05–21.16 WIB): file 4 dan 6 PASS; file 9 hanya N05 yang FAIL pada 2 dari 2 run (N07 PASS); file 11 hanya N04 dan N06 yang FAIL. Screenshot kegagalan TC-UPDATE-N04 kini memperlihatkan tanggal lahir `2099-15-01` yang tersimpan, bukan spinner. |

### 7.3 Rekaman Video dan Run Tambahan (17 Desember 2026, malam)

Video tidak hanya dicek bisa diputar, tetapi juga isinya. Caranya: (1) frame terakhir harus memperlihatkan perintah terakhir spec; (2) setiap jeda gambar diam dibandingkan frame sebelum dan sesudahnya, dan kalau perintahnya sama berarti halaman memang sedang dimuat (wajar), tetapi kalau sesudahnya banyak langkah sudah selesai berarti ada bagian yang hilang; (3) lembar kontak (satu frame tiap beberapa detik) dipakai untuk memastikan setiap tes terlihat. Pemeriksaan jeda saja tidak cukup, karena bagian yang hilang kadang tidak tercatat sebagai jeda.

| Kejadian | Penyebab | Penanganan |
|---|---|---|
| Banyak video terpotong atau bolong di tengah: gambar berhenti di satu langkah lalu melompat, dan sebagian tes tidak terekam. Terjadi pada video Edge pagi (file 9, 10, 12), video Edge pukul 21.05–21.28 (file 4, 6, 9, 11), dan video Electron pukul 22.05–22.10 (file 4, 6, 9). | **Dugaan, belum terbukti:** komputer terlalu sibuk saat merekam. Komputer hanya punya 4 inti logis; sesaat setelah run Electron, Discord sendiri memakai ±22% dari seluruh CPU, ditambah Chrome, VS Code, dan Cypress Runner yang terbuka. Menurut kode Cypress (`video_capture.js`), frame dibuang saat ffmpeg belum siap menerima, sehingga video diam lalu melompat. Electron juga terpotong, jadi masalahnya bukan khas Edge. Log debug Cypress tidak keluar di lingkungan ini, jadi jumlah frame yang dibuang tidak bisa dipastikan. Bagian yang hilang juga sering jatuh pada tes pertama setelah `cy.session` dibuat. | Aplikasi berat ditutup, lalu file direkam ulang di Edge satu per satu, maksimal 2 percobaan per file. Hasil: file 6 dan 4 lengkap pada percobaan pertama (22.29 dan 22.31); file 9 dan 10 lengkap pada percobaan kedua (22.36 dan 22.40), karena percobaan pertama kehilangan TC-CREATE-N07 dan isi TC-READ-N01. Hasil tes pada rekaman ulang file 4, 6, 9, dan 10 (baik di Edge maupun Electron) sama dengan hasil resmi. Video yang terpotong dihapus setelah penggantinya terbukti lengkap. Tidak ada video final yang berasal dari Electron. |
| Situs demo di-reset sebelum pukul 22.42: sekitar pukul 21.30 masih ada 172 karyawan, pukul 22.44 tinggal 38. | Reset rutin situs demo, bukan akibat tes. | Run file 11 pukul 22.43 dicatat sebagai riwayat (lihat baris berikut). Videonya tidak dipakai. |
| Run file 11 pukul 22.43: TC-UPDATE-N06 berhenti di pesan `PRASYARAT: pemilik ID tidak termasuk 50 karyawan yang dimuat halaman edit` (halaman edit memuat 45 karyawan). TC-UPDATE-N04 tetap FAIL (`2099-15-01` tersimpan, BUG-03). | Prasyarat BUG-02 (lebih dari 50 karyawan) tidak terpenuhi setelah reset. Angka 45 = 38 karyawan situs demo + 7 karyawan uji milik file 11 yang saat itu belum dihapus (6 dari `beforeEach`, 1 dari TC-UPDATE-N06; semuanya baru dihapus di `after()`). Angkanya cocok dengan hitungan API pukul 22.44 setelah pembersihan (38), tetapi tidak bisa dipastikan mutlak karena pengguna lain bisa mengubah data di sela waktu itu. Pukul 23.05 jumlahnya sudah 101. | TC-UPDATE-N06 pada run ini berstatus **Blocked**, bukan PASS dan bukan bug. Hasil resmi tetap dari run 21.14 (saat itu ada 172 karyawan dan BUG-02 muncul): 33 tes, 28 PASS, 5 FAIL. |
| Rekaman ulang file 12 pukul 23.06 dan 23.10 gagal: `cy.login()` di `beforeEach` dan `after()` berhenti dengan `expected .../auth/login to include /dashboard/index`; 0 tes berjalan. | Server situs demo sedang lambat. Diukur dengan curl pukul 23.07–23.08: login Admin tetap berhasil (302 ke Dashboard), tetapi jawabannya butuh 9,3–11,8 detik, melebihi batas 10 detik (`defaultCommandTimeout`) di `cy.login()`. **Bukan bug aplikasi.** | Kode tes tidak diubah. Tidak ada data yang tertinggal, karena login gagal sebelum karyawan uji dibuat. Hasil resmi file 12 tetap dari run 09.52 (2 PASS). Video lengkap file 12 belum ada. |

**Daftar video final** (`cypress/videos/`, semua direkam dengan Microsoft Edge 159 headless):

| File spec | Selesai direkam | Durasi | Lengkap? | Catatan |
|---|---|---|---|---|
| `3-orangehrm-login` | 09.40 | 0:17 | Ya | Berakhir tepat di assertion terakhir (judul Dashboard). |
| `4-orangehrm-create` | 22.31 | 0:41 | Ya | Rekaman ulang. |
| `5-orangehrm-read` | 09.41 | 0:23 | Ya | |
| `6-orangehrm-update` | 22.29 | 0:42 | Ya | Rekaman ulang. |
| `7-orangehrm-delete` | 09.44 | 1:14 | Ya | Jeda di awal karena halaman login lama dimuat. |
| `8-orangehrm-login-negative` | 20.22 | 1:18 | Ya | Dari run setelah perbaikan TC-LOGIN-N08. |
| `9-orangehrm-create-negative` | 22.36 | 2:30 | Ya | Rekaman ulang, percobaan kedua. |
| `10-orangehrm-read-negative` | 22.40 | 0:43 | Ya | Rekaman ulang, percobaan kedua. |
| `11-orangehrm-update-negative` | 20.23 | 1:06 | Ya | Direkam **sebelum** `cy.tungguFormSiap()` ditambahkan, jadi di akhir TC-UPDATE-N04 masih terlihat spinner. Bukti tanggal `2099-15-01` ada di screenshot run 21.14. TC-UPDATE-N06 di video ini memperlihatkan BUG-02 (2 pemilik Employee ID yang sama). |
| `12-orangehrm-delete-negative` | 09.52 | 0:28 | **Tidak** | Isi TC-DELETE-N01 tidak terekam. Rekaman ulang pukul 23.06 dan 23.10 gagal karena server lambat (lihat tabel di atas). |

---

## 8. Cara Menjalankan

```bash
# Semua tes OrangeHRM (positif + negatif)
npm test

# Hanya tes positif (file 3–7)
npm run test:positif

# Hanya tes negatif (file 8–12)
npm run test:negatif

# Membuka Cypress Runner (mode tampilan)
npm run cy:open
```

Catatan:

- Tes negatif **sengaja** ada yang merah. Merah = bug ditemukan (lihat bagian 5).
- Kalau koneksi lambat, muatan halaman pertama tiap file bisa butuh beberapa menit (lihat OBS-04).
- Dengan browser Edge, jalankan satu file per perintah, karena Cypress 16.2.1 crash saat berpindah file di Edge 159 (lihat bagian 7.2). Contoh: `npx cypress run --browser edge --spec "cypress/e2e/8-orangehrm-login-negative.cy.js" --config video=true`.
- Data karyawan untuk tes dibuat lewat API di awal tes, lalu dihapus otomatis di akhir (`cy.buatKaryawanApi` dan `cy.hapusKaryawanByEmployeeId` di `cypress/support/commands.js`).
- Saat merekam video, tutup aplikasi berat (misalnya Discord, Chrome, dan Cypress Runner), lalu periksa isi video, bukan hanya apakah video bisa diputar (lihat bagian 7.3).

---

## 9. Kesimpulan

OrangeHRM **berjalan lancar untuk penggunaan normal**: kelima alur utama lulus, dan sebagian besar input yang salah sudah ditolak dengan benar, termasuk percobaan XSS dan SQL Injection. Meski begitu, aplikasi ini **tidak sepenuhnya bebas masalah**. Pengujian negatif menemukan 5 bug. Dua yang paling penting untuk segera ditangani adalah:

1. **BUG-01 (High, P1):** tidak ada pembatasan percobaan login, sehingga akun Admin rawan ditebak.
2. **BUG-02 (High, P1):** Employee ID bisa ganda lewat halaman edit, sehingga keunikan data karyawan rusak.

Ini menunjukkan pentingnya pengujian negatif. Kalau hanya menguji alur yang benar, kelima tes positif akan hijau semua dan kelemahan-kelemahan di atas tidak akan pernah terlihat.
