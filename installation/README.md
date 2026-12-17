# Panduan Instalasi dan Konfigurasi Environment
## Automated Software Testing – OrangeHRM menggunakan Cypress

Dokumen ini merupakan panduan teknis untuk melakukan instalasi, konfigurasi, dan persiapan lingkungan pengujian (*testing environment*) pada proyek **Automated Software Testing menggunakan Cypress terhadap OrangeHRM Open Source Demo**.

Panduan ini dibuat sebagai dokumentasi pendukung mata kuliah **Software Quality Assurance (SQA)**, khususnya untuk memastikan bahwa seluruh anggota Kelompok 1 dapat menjalankan proyek pengujian otomatis menggunakan lingkungan pengembangan yang relatif seragam pada laptop masing-masing.

Melalui panduan ini, setiap anggota kelompok diharapkan mampu melakukan proses pengambilan source code dari GitHub, menginstal perangkat lunak yang dibutuhkan, mengonfigurasi Cypress, menjalankan test case, serta memahami hasil pengujian yang dihasilkan.

---

# DAFTAR ISI

1. [Informasi Proyek](#1-informasi-proyek)
2. [Gambaran Umum Lingkungan Pengujian](#2-gambaran-umum-lingkungan-pengujian)
3. [Persyaratan Sistem](#3-persyaratan-sistem)
4. [Software dan Tools yang Dibutuhkan](#4-software-dan-tools-yang-dibutuhkan)
5. [Persiapan dan Instalasi Software](#5-persiapan-dan-instalasi-software)
6. [Clone Repository dari GitHub](#6-clone-repository-dari-github)
7. [Instalasi Dependency Proyek](#7-instalasi-dependency-proyek)
8. [Konfigurasi Cypress](#8-konfigurasi-cypress)
9. [Struktur Direktori Proyek](#9-struktur-direktori-proyek)
10. [Menjalankan Pengujian Otomatis](#10-menjalankan-pengujian-otomatis)
11. [Penjelasan Skenario Pengujian](#11-penjelasan-skenario-pengujian)
12. [Memahami Hasil Pengujian](#12-memahami-hasil-pengujian)
13. [Mengelola Repository dan Sinkronisasi Kode](#13-mengelola-repository-dan-sinkronisasi-kode)
14. [Troubleshooting](#14-troubleshooting)
15. [Checklist Persiapan Anggota Kelompok](#15-checklist-persiapan-anggota-kelompok)
16. [Tim Pengembang](#16-tim-pengembang)

---

# 1. Informasi Proyek

| Informasi | Keterangan |
|---|---|
| Mata Kuliah | Software Quality Assurance (SQA) |
| Nama Proyek | Pengujian Regresi Otomatis Fungsi Create, Read, Update, Delete (CRUD) pada Sistem Manajemen SDM Menggunakan Cypress |
| Objek Pengujian | OrangeHRM Open Source Demo |
| Kelompok | Kelompok 1 |
| Kelompok Proyek | Kelompok 1, studi kasus nomor 10 |
| Jenis Pengujian | Automated End-to-End Testing |
| Framework Pengujian | Cypress |
| Bahasa Pemrograman | JavaScript |
| Runtime Environment | Node.js |
| Package Manager | npm |
| Repository | https://github.com/illhammf/sqa-orangehrm-cypress |

## 1.1 Tujuan Dokumentasi

Dokumentasi instalasi ini memiliki beberapa tujuan:

1. Memberikan panduan instalasi seluruh perangkat lunak yang diperlukan untuk menjalankan proyek.
2. Memastikan setiap anggota kelompok memiliki lingkungan pengembangan yang sesuai.
3. Menjelaskan cara mengambil source code proyek melalui GitHub.
4. Memberikan petunjuk instalasi seluruh dependency yang dibutuhkan.
5. Menjelaskan cara menjalankan Cypress menggunakan mode GUI maupun CLI.
6. Membantu anggota kelompok memahami fungsi setiap file pengujian.
7. Menjadi referensi ketika terjadi permasalahan pada proses instalasi maupun pelaksanaan pengujian.

Dengan adanya dokumentasi ini, setiap anggota kelompok dapat melakukan persiapan secara mandiri tanpa harus melakukan konfigurasi ulang proyek dari awal.

## 1.2 Repository GitHub

Seluruh source code dan dokumentasi proyek disimpan dalam repository GitHub berikut:

**GitHub Repository:**

https://github.com/illhammf/sqa-orangehrm-cypress

Repository tersebut menjadi sumber utama proyek yang digunakan oleh seluruh anggota kelompok.

---

# 2. Gambaran Umum Lingkungan Pengujian

Sebelum melakukan instalasi, penting untuk memahami teknologi dan komponen yang digunakan dalam proyek ini.

## 2.1 Arsitektur Pengujian

Proyek ini menggunakan pendekatan *End-to-End Testing* (E2E), yaitu pengujian otomatis yang mensimulasikan interaksi pengguna terhadap aplikasi web melalui browser.

Secara umum, alur pengujian bekerja sebagai berikut:

1. Penguji menyiapkan source code dan dependency proyek.
2. Cypress dijalankan melalui terminal atau Cypress Test Runner.
3. Cypress membuka browser yang digunakan untuk pengujian.
4. Test script menjalankan instruksi otomatis, seperti mengisi formulir, menekan tombol, dan melakukan pencarian.
5. Browser mengirimkan permintaan kepada aplikasi OrangeHRM.
6. OrangeHRM memproses permintaan dan memberikan respons.
7. Cypress memeriksa hasil yang ditampilkan melalui assertion.
8. Hasil pengujian ditampilkan sebagai Passed atau Failed.

### Diagram Arsitektur

```text
+---------------------------+
|       QA Tester           |
|   (Anggota Kelompok 1)    |
+-------------+-------------+
              |
              v
+---------------------------+
|    Visual Studio Code     |
|   Source Code & Test Case |
+-------------+-------------+
              |
              v
+---------------------------+
|       Node.js & npm       |
|   Runtime & Dependencies  |
+-------------+-------------+
              |
              v
+---------------------------+
|         Cypress           |
|     Testing Framework     |
+-------------+-------------+
              |
              v
+---------------------------+
|       Web Browser         |
|    Edge / Google Chrome   |
+-------------+-------------+
              |
              v
+---------------------------+
|       OrangeHRM Demo      |
|    Target Web Application |
+-------------+-------------+
              |
              v
+---------------------------+
|     Testing Results       |
|    Passed / Failed        |
+---------------------------+
```

## 2.2 Teknologi yang Digunakan

| Teknologi | Peran dalam Proyek |
|---|---|
| JavaScript | Bahasa pemrograman untuk membuat skenario pengujian otomatis |
| Node.js | Menyediakan lingkungan untuk menjalankan Cypress |
| npm | Mengelola package dan dependency proyek |
| Cypress | Menjalankan pengujian otomatis terhadap aplikasi web |
| Git | Mengelola perubahan source code |
| GitHub | Menyimpan dan membagikan repository proyek |
| Visual Studio Code | Editor untuk mengembangkan dan mengelola test script |
| Microsoft Edge / Chrome | Browser untuk menjalankan skenario pengujian |

## 2.3 Alur Kerja Pengujian

Alur kerja pengujian dalam proyek ini mengikuti tahapan berikut:

**Persiapan Environment → Instalasi Dependency → Menjalankan Cypress → Eksekusi Test Case → Verifikasi Hasil → Dokumentasi Pengujian.**

Setiap tahapan memiliki fungsi tersendiri untuk memastikan proses pengujian dapat berjalan dengan baik.

---

# 3. Persyaratan Sistem

Sebelum melakukan instalasi, pastikan perangkat yang digunakan telah memenuhi persyaratan sistem berikut.

## 3.1 Persyaratan Perangkat Keras (Hardware Requirements)

| Komponen | Minimum | Rekomendasi |
|---|---|---|
| Processor | Dual Core | Intel Core i3 / AMD Ryzen 3 atau lebih tinggi |
| RAM | 4 GB | 8 GB atau lebih |
| Storage | 2 GB ruang kosong | 5 GB atau lebih |
| Sistem Operasi | Windows 10 64-bit | Windows 11 64-bit |
| Koneksi Internet | Diperlukan | Koneksi stabil |

Spesifikasi tersebut merupakan rekomendasi praktis untuk menjalankan editor, browser, Node.js, dan Cypress secara bersamaan.

## 3.2 Persyaratan Perangkat Lunak (Software Requirements)

| No. | Software | Keterangan | Status |
|---|---|---|---|
| 1 | Git | Mengambil repository dari GitHub | Wajib |
| 2 | Node.js LTS | Runtime JavaScript | Wajib |
| 3 | npm | Package manager Node.js | Termasuk Node.js |
| 4 | Visual Studio Code | Editor source code | Direkomendasikan |
| 5 | Microsoft Edge | Browser pengujian | Wajib tersedia |
| 6 | Cypress | Framework E2E Testing | Diinstal melalui npm |
| 7 | OrangeHRM Demo | Aplikasi target pengujian | Diakses secara online |

**Catatan penting:**

Tidak semua komponen harus diinstal secara terpisah. Cypress akan diinstal sebagai dependency proyek melalui npm. Sementara itu, npm sudah disertakan dalam instalasi Node.js.

---

# 4. Software dan Tools yang Dibutuhkan

Bagian ini menjelaskan fungsi masing-masing perangkat lunak serta alasan penggunaannya dalam proyek.

## 4.1 Git

Git merupakan sistem kontrol versi (*Version Control System*) yang digunakan untuk mengelola perubahan kode program.

Dalam proyek ini, Git digunakan untuk:

- Mengambil source code dari GitHub.
- Memperbarui kode ketika terdapat perubahan.
- Menyimpan perubahan yang dilakukan anggota kelompok.
- Mengelola riwayat perubahan proyek.

Website resmi:

https://git-scm.com/

## 4.2 Node.js

Node.js merupakan JavaScript runtime yang memungkinkan kode JavaScript dijalankan di luar browser.

Dalam proyek ini, Node.js diperlukan karena Cypress berjalan menggunakan lingkungan Node.js.

Website resmi:

https://nodejs.org/

**Versi yang direkomendasikan:** Node.js LTS.

## 4.3 npm

npm (*Node Package Manager*) merupakan pengelola package yang digunakan untuk menginstal dan mengelola dependency JavaScript.

Dalam proyek ini, npm digunakan untuk:

- Menginstal Cypress.
- Menginstal package yang dibutuhkan.
- Mengelola versi dependency.
- Menjalankan perintah proyek melalui terminal.

npm sudah termasuk ketika menginstal Node.js.

Website dokumentasi:

https://docs.npmjs.com/

## 4.4 Visual Studio Code

Visual Studio Code merupakan editor kode yang digunakan untuk mengembangkan, membaca, dan mengelola file pengujian Cypress.

Website resmi:

https://code.visualstudio.com/

Extension tambahan yang direkomendasikan:

| Extension | Fungsi |
|---|---|
| Prettier - Code Formatter | Merapikan format kode |
| JavaScript (ES6) Code Snippets | Membantu penulisan kode JavaScript |
| GitLens | Membantu melihat riwayat perubahan Git |

Extension tersebut bersifat opsional dan tidak memengaruhi kemampuan dasar proyek untuk dijalankan.

## 4.5 Cypress

Cypress merupakan framework pengujian otomatis yang digunakan untuk menguji aplikasi web.

Cypress memungkinkan penguji melakukan berbagai interaksi secara otomatis, seperti:

- Membuka halaman aplikasi.
- Mengisi input username dan password.
- Menekan tombol Login.
- Menambahkan data karyawan.
- Melakukan pencarian data.
- Memperbarui informasi karyawan.
- Menghapus data karyawan.
- Memverifikasi hasil setiap proses.

Website resmi:

https://www.cypress.io/

Dokumentasi:

https://docs.cypress.io/

## 4.6 Microsoft Edge / Google Chrome

Browser digunakan sebagai media eksekusi pengujian.

Dalam proyek ini, browser akan dikendalikan oleh Cypress untuk menjalankan seluruh instruksi yang terdapat dalam test script.

Browser yang direkomendasikan:

- Microsoft Edge
- Google Chrome

Website:

- https://www.microsoft.com/edge
- https://www.google.com/chrome/

---

# 5. Persiapan dan Instalasi Software

Bagian ini menjelaskan tahapan instalasi software pada perangkat masing-masing anggota kelompok.

Seluruh langkah berikut menggunakan sistem operasi Windows.

## 5.1 Instalasi Git

**Langkah 1 – Mengunduh Git**

1. Buka browser.
2. Kunjungi https://git-scm.com/downloads.
3. Pilih Windows.
4. Unduh installer Git sesuai arsitektur perangkat.
5. Tunggu hingga proses download selesai.

**Langkah 2 – Menginstal Git**

1. Jalankan installer Git.
2. Ikuti petunjuk instalasi.
3. Gunakan konfigurasi default jika tidak memiliki kebutuhan khusus.
4. Selesaikan proses instalasi.

**Langkah 3 – Memverifikasi Instalasi**

Buka PowerShell atau terminal VS Code.

Jalankan:

```bash
git --version
```

Contoh hasil:

```text
git version 2.xx.x
```

Nomor versi dapat berbeda sesuai versi Git yang diinstal.

Jika versi berhasil ditampilkan, Git sudah siap digunakan.

## 5.2 Instalasi Node.js

**Langkah 1 – Mengunduh Node.js**

1. Buka https://nodejs.org/.
2. Pilih versi LTS.
3. Unduh installer Windows.
4. Tunggu proses download selesai.

**Langkah 2 – Menginstal Node.js**

1. Jalankan installer.
2. Ikuti instruksi instalasi.
3. Pastikan komponen npm ikut diinstal.
4. Selesaikan proses instalasi.

**Langkah 3 – Memverifikasi Node.js**

Buka terminal baru dan jalankan:

```bash
node -v
```

Contoh:

```text
v24.x.x
```

**Langkah 4 – Memverifikasi npm**

Jalankan:

```bash
npm -v
```

Contoh:

```text
11.x.x
```

Nomor versi di atas hanya contoh. Versi aktual mengikuti versi Node.js LTS yang digunakan.

Jika kedua perintah berhasil, Node.js dan npm telah siap digunakan.

## 5.3 Instalasi Visual Studio Code

**Langkah 1 – Download**

Kunjungi:

https://code.visualstudio.com/

Pilih installer Windows.

**Langkah 2 – Instalasi**

1. Jalankan installer.
2. Ikuti instruksi instalasi.
3. Pilih lokasi instalasi jika diperlukan.
4. Selesaikan proses instalasi.
5. Jalankan Visual Studio Code.

**Langkah 3 – Memasang Extension (Opsional)**

1. Buka Visual Studio Code.
2. Pilih menu Extensions.
3. Cari extension Prettier.
4. Klik Install.
5. Ulangi untuk extension tambahan jika diperlukan.

---

# 6. Clone Repository dari GitHub

Setelah seluruh software berhasil diinstal, tahap selanjutnya adalah mengambil source code proyek dari GitHub.

Proses ini disebut *cloning repository*.

## 6.1 Membuka Repository

Buka alamat berikut:

https://github.com/illhammf/sqa-orangehrm-cypress

Pada halaman repository, anggota kelompok dapat melihat seluruh file, direktori, konfigurasi, serta dokumentasi proyek.

## 6.2 Menentukan Lokasi Penyimpanan Proyek

Tentukan folder tempat menyimpan proyek.

Contohnya, proyek akan disimpan pada folder Documents.

Buka PowerShell dan jalankan:

```powershell
cd $HOME\Documents
```

Perintah tersebut digunakan untuk berpindah ke direktori Documents milik pengguna Windows.

## 6.3 Melakukan Clone Repository

Jalankan perintah:

```bash
git clone https://github.com/illhammf/sqa-orangehrm-cypress.git
```

Penjelasan:

| Perintah | Fungsi |
|---|---|
| `git clone` | Mengambil repository dari GitHub |
| URL repository | Menentukan alamat repository yang akan diunduh |

Tunggu hingga proses cloning selesai.

Jika berhasil, folder `sqa-orangehrm-cypress` akan dibuat secara otomatis.

## 6.4 Masuk ke Direktori Proyek

Jalankan:

```bash
cd sqa-orangehrm-cypress
```

Pastikan terminal sudah berada di dalam direktori proyek.

## 6.5 Memeriksa Isi Repository

Jalankan:

```powershell
dir
```

Pastikan file utama proyek terlihat.

Contoh:

```text
cypress/
docs/
cypress.config.js
package.json
package-lock.json
README.md
```

## 6.6 Membuka Proyek di Visual Studio Code

Setelah berhasil melakukan cloning, jalankan:

```bash
code .
```

Perintah tersebut akan membuka folder proyek menggunakan Visual Studio Code.

Jika perintah `code` tidak dikenali, buka Visual Studio Code secara manual, kemudian pilih:

**File → Open Folder → sqa-orangehrm-cypress**

Pilih folder hasil cloning tadi.

---

# 7. Instalasi Dependency Proyek

Setelah repository berhasil diunduh, langkah berikutnya adalah melakukan instalasi seluruh dependency.

## 7.1 Mengenal package.json

File `package.json` merupakan file konfigurasi utama proyek Node.js.

File tersebut menyimpan informasi seperti:

- Nama proyek.
- Versi proyek.
- Scripts.
- Dependency.
- Informasi package yang digunakan.

Contoh struktur:

```json
{
  "scripts": {
    "cy:open": "cypress open",
    "cy:run": "cypress run"
  },
  "devDependencies": {
    "cypress": "^15.0.0"
  }
}
```

Contoh tersebut hanya ilustrasi. Gunakan isi `package.json` yang benar-benar tersedia dalam repository.

## 7.2 Mengenal package-lock.json

`package-lock.json` berfungsi mengunci versi dependency yang telah diinstal.

Tujuannya adalah menjaga konsistensi dependency ketika proyek dijalankan pada perangkat berbeda.

File ini penting untuk membantu setiap anggota menggunakan versi package yang sama.

## 7.3 Menjalankan Instalasi Dependency

Pastikan terminal berada pada direktori utama proyek.

Jalankan:

```bash
npm install
```

npm akan membaca `package.json` dan `package-lock.json`, kemudian mengunduh dependency yang dibutuhkan.

Tunggu sampai proses instalasi selesai.

## 7.4 Memeriksa Folder node_modules

Setelah instalasi selesai, npm akan membuat folder:

```text
node_modules/
```

Folder tersebut berisi seluruh package yang dibutuhkan proyek, termasuk Cypress dan dependency pendukungnya.

Folder ini tidak perlu diambil dari GitHub karena setiap anggota akan membuatnya sendiri melalui proses instalasi.

## 7.5 Memeriksa Instalasi Cypress

Jalankan:

```bash
npx cypress version
```

Jika berhasil, terminal akan menampilkan informasi versi Cypress.

Selanjutnya, periksa binary Cypress:

```bash
npx cypress verify
```

Perintah tersebut membantu memastikan Cypress dapat dijalankan pada perangkat.

**Catatan:** Jangan menginstal Cypress secara global apabila proyek sudah menyediakan Cypress sebagai dependency lokal.

---

# 8. Konfigurasi Cypress

Setelah dependency berhasil diinstal, langkah selanjutnya adalah memahami konfigurasi Cypress.

## 8.1 File Konfigurasi

File konfigurasi utama:

```text
cypress.config.js
```

File ini digunakan untuk mengatur perilaku Cypress ketika menjalankan pengujian.

Beberapa konfigurasi penting meliputi:

| Konfigurasi | Fungsi |
|---|---|
| `baseUrl` | Menentukan alamat aplikasi target |
| `specPattern` | Menentukan lokasi file test case |
| `supportFile` | Menentukan file pendukung pengujian |
| `e2e` | Mengatur konfigurasi End-to-End Testing |

## 8.2 Alamat Aplikasi Target

Aplikasi yang menjadi objek pengujian:

```text
https://opensource-demo.orangehrmlive.com
```

Alamat tersebut digunakan sebagai `baseUrl` apabila konfigurasi proyek menggunakan pendekatan base URL.

## 8.3 Memahami Perintah cy.visit()

Pada file pengujian terdapat perintah:

```javascript
cy.visit('/web/index.php/auth/login');
```

Perintah tersebut digunakan untuk membuka halaman login OrangeHRM.

Apabila `baseUrl` sudah dikonfigurasi, Cypress akan menggabungkan alamat dasar dengan path tersebut.

## 8.4 File Pendukung Cypress

Pada proyek ini terdapat direktori:

```text
cypress/support/
```

Direktori tersebut berisi file pendukung seperti:

- `commands.js`
- `e2e.js`

File `commands.js` dapat digunakan untuk menyimpan custom command.

File `e2e.js` digunakan untuk memuat konfigurasi atau kode pendukung yang dijalankan sebelum test spec.

---

# 9. Struktur Direktori Proyek

Berikut merupakan gambaran struktur direktori proyek yang digunakan.

```text
sqa-orangehrm-cypress/
│
├── cypress/
│   │
│   ├── e2e/
│   │   ├── 1-getting-started/
│   │   ├── 2-advanced-examples/
│   │   │
│   │   ├── 3-orangehrm-login.cy.js
│   │   ├── 4-orangehrm-create.cy.js
│   │   ├── 5-orangehrm-read.cy.js
│   │   ├── 6-orangehrm-update.cy.js
│   │   └── 7-orangehrm-delete.cy.js
│   │
│   ├── fixtures/
│   │   └── example.json
│   │
│   └── support/
│       ├── commands.js
│       └── e2e.js
│
├── docs/
│   │
│   ├── report/
│   │
│   └── screenshots/
│       ├── 01-login.png
│       ├── 02-create-employee.png
│       ├── 03-read-employee.png
│       ├── 04-update-employee.png
│       └── 05-delete-employee.png
│
├── node_modules/
│
├── cypress.config.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

Keterangan masing-masing direktori:

| File / Direktori | Fungsi |
|---|---|
| `cypress/` | Direktori utama pengujian Cypress |
| `cypress/e2e/` | Menyimpan seluruh test case |
| `1-getting-started/` | Contoh pengujian bawaan Cypress |
| `2-advanced-examples/` | Contoh pengujian lanjutan bawaan Cypress |
| `fixtures/` | Menyimpan data pendukung pengujian |
| `support/` | Menyimpan konfigurasi dan custom command |
| `docs/report/` | Menyimpan dokumentasi laporan proyek |
| `docs/screenshots/` | Menyimpan bukti visual hasil pengujian |
| `node_modules/` | Menyimpan dependency hasil instalasi npm |
| `cypress.config.js` | Konfigurasi utama Cypress |
| `package.json` | Informasi proyek dan dependency |
| `package-lock.json` | Pengunci versi dependency |
| `.gitignore` | Menentukan file yang tidak disertakan ke Git |
| `README.md` | Dokumentasi utama proyek |

**Catatan:** Folder `node_modules/` terbentuk setelah menjalankan `npm install` dan tidak perlu diunduh secara terpisah.

---

# 10. Menjalankan Pengujian Otomatis

Setelah semua tahap instalasi selesai, anggota kelompok sudah dapat menjalankan test case.

Terdapat dua metode utama untuk menjalankan Cypress.

## 10.1 Metode Pertama: Interactive Mode (GUI)

Interactive Mode merupakan metode pengujian menggunakan antarmuka grafis Cypress.

Metode ini direkomendasikan bagi anggota kelompok yang baru pertama kali menjalankan proyek.

**Langkah 1 – Membuka Terminal**

Buka terminal VS Code.

Pastikan terminal berada di direktori:

```text
sqa-orangehrm-cypress
```

**Langkah 2 – Menjalankan Cypress**

Jalankan:

```bash
npx cypress open
```

**Langkah 3 – Memilih E2E Testing**

Setelah Cypress terbuka:

1. Pilih menu E2E Testing.
2. Tunggu Cypress melakukan pemeriksaan konfigurasi.
3. Pilih browser yang tersedia.
4. Klik Start E2E Testing.

**Langkah 4 – Memilih File Pengujian**

Cypress akan menampilkan daftar file pengujian.

Pilih salah satu file yang ingin dijalankan.

Contohnya:

```text
3-orangehrm-login.cy.js
```

**Langkah 5 – Melihat Hasil Pengujian**

Cypress akan menjalankan test case secara otomatis.

Pada bagian hasil pengujian, anggota kelompok dapat melihat:

- Perintah yang sedang dijalankan.
- Interaksi yang dilakukan terhadap aplikasi.
- Assertion yang berhasil.
- Assertion yang gagal.
- Detail error apabila terjadi kegagalan.

## 10.2 Metode Kedua: Headless Mode (CLI)

Headless Mode digunakan untuk menjalankan pengujian melalui terminal tanpa membuka antarmuka Cypress Test Runner.

Metode ini berguna untuk menjalankan pengujian secara lebih praktis.

**Menjalankan seluruh pengujian:**

```bash
npm test
```

Gunakan `npm test`, bukan `npx cypress run`. Tanpa `--spec`, `npx cypress run` menjalankan **semua** file di `cypress/e2e/`, termasuk contoh bawaan Cypress di folder `1-getting-started/` dan `2-advanced-examples/`. Contoh bawaan itu bukan hasil kelompok dan membuat run jauh lebih lama. `npm test` hanya menjalankan file tes kelompok (file 3–12), sesuai pola yang sudah disiapkan di `package.json`.

Perintah lain yang tersedia:

```bash
npm run test:positif   # hanya tes positif (file 3–7)
npm run test:negatif   # hanya tes negatif (file 8–12)
```

`npm test` akan berakhir dengan status gagal (exit code bukan 0) selama bug yang sudah diketahui masih ada di aplikasi. Hal itu wajar. Daftar tes yang memang diharapkan merah ada di `docs/laporan-hasil-pengujian.md`.

**Menjalankan pengujian Login:**

```bash
npx cypress run --spec "cypress/e2e/3-orangehrm-login.cy.js"
```

**Menjalankan pengujian Create:**

```bash
npx cypress run --spec "cypress/e2e/4-orangehrm-create.cy.js"
```

**Menjalankan pengujian Read:**

```bash
npx cypress run --spec "cypress/e2e/5-orangehrm-read.cy.js"
```

**Menjalankan pengujian Update:**

```bash
npx cypress run --spec "cypress/e2e/6-orangehrm-update.cy.js"
```

**Menjalankan pengujian Delete:**

```bash
npx cypress run --spec "cypress/e2e/7-orangehrm-delete.cy.js"
```

Pengujian CLI dapat menggunakan browser yang ditentukan melalui konfigurasi atau parameter browser Cypress.

Contoh:

```bash
npx cypress run --browser edge --spec "cypress/e2e/4-orangehrm-create.cy.js"
```

Selalu sertakan `--spec` saat memakai `npx cypress run`, supaya contoh bawaan Cypress tidak ikut berjalan.

Pastikan browser Edge sudah terinstal dan dikenali oleh Cypress.

## 10.3 Menjalankan Pengujian Berdasarkan Urutan CRUD

Setiap file tes bersifat **mandiri**. Tes yang membutuhkan data karyawan membuat karyawan ujinya sendiri dengan Employee ID dari `employeeIdUnik()`, lalu menghapusnya kembali di `after()`. Tes Read, Update, dan tes negatif CRUD menyiapkan karyawan lewat API (`cy.buatKaryawanApi()`), sedangkan tes Create dan Delete membuatnya lewat form Add Employee karena form itu bagian dari yang diuji. Karena itu, setiap file dapat dijalankan sendiri-sendiri dan dalam urutan apa pun.

Urutan berikut hanya dipakai untuk **memudahkan penjelasan** alur CRUD, misalnya saat presentasi, dan **bukan syarat** agar tes berhasil:

1. Login.
2. Create Employee.
3. Read Employee.
4. Update Employee.
5. Delete Employee.

Employee ID tidak perlu disesuaikan secara manual. Data pada aplikasi demo memang dapat berubah atau terhapus karena digunakan bersama dan rutin di-reset, tetapi tes tidak bergantung pada data yang sudah ada.

---

# 11. Penjelasan Skenario Pengujian

Bagian ini menjelaskan fungsi setiap file pengujian yang terdapat dalam proyek.

## 11.1 Login Testing

**File:**

```text
3-orangehrm-login.cy.js
```

**Test Case:**

```text
TC-LOGIN-001
```

Tujuan:

Memastikan administrator dapat melakukan autentikasi menggunakan username dan password yang valid.

Tahapan pengujian:

1. Membuka halaman login OrangeHRM.
2. Mengisi username.
3. Mengisi password.
4. Menekan tombol Login.
5. Memastikan pengguna diarahkan ke Dashboard.
6. Memastikan elemen Dashboard terlihat.

Hasil yang diharapkan:

Pengguna berhasil masuk ke sistem dan halaman Dashboard ditampilkan.

## 11.2 Create Employee Testing

**File:**

```text
4-orangehrm-create.cy.js
```

**Test Case:**

```text
TC-CREATE-001
```

Tujuan:

Memastikan administrator dapat menambahkan data karyawan baru ke dalam sistem.

Tahapan pengujian:

1. Login ke OrangeHRM.
2. Membuka modul PIM.
3. Memilih menu Add Employee.
4. Mengisi First Name.
5. Mengisi Middle Name.
6. Mengisi Last Name.
7. Mengisi Employee ID.
8. Menekan tombol Save.
9. Memastikan halaman Personal Details ditampilkan.
10. Memverifikasi informasi karyawan.

Hasil yang diharapkan:

Data karyawan berhasil ditambahkan dan informasi yang dimasukkan dapat ditampilkan kembali.

## 11.3 Read Employee Testing

**File:**

```text
5-orangehrm-read.cy.js
```

**Test Case:**

```text
TC-READ-001
```

Tujuan:

Memastikan administrator dapat mencari dan membaca informasi karyawan berdasarkan Employee ID.

Tahapan pengujian:

1. Login ke OrangeHRM.
2. Membuka halaman Employee List.
3. Mengisi Employee ID pada kolom pencarian.
4. Menekan tombol Search.
5. Memastikan data karyawan ditemukan.
6. Memverifikasi nama karyawan pada hasil pencarian.

Hasil yang diharapkan:

Sistem menampilkan data karyawan yang sesuai dengan Employee ID yang dicari.

## 11.4 Update Employee Testing

**File:**

```text
6-orangehrm-update.cy.js
```

**Test Case:**

```text
TC-UPDATE-001
```

Tujuan:

Memastikan administrator dapat memperbarui informasi karyawan yang telah terdaftar.

Tahapan pengujian:

1. Login ke OrangeHRM.
2. Membuka halaman Employee List.
3. Mencari karyawan berdasarkan Employee ID.
4. Membuka informasi Personal Details.
5. Mengubah informasi karyawan.
6. Menyimpan perubahan.
7. Memverifikasi informasi terbaru.

Hasil yang diharapkan:

Informasi karyawan berhasil diperbarui dan perubahan tersimpan pada sistem.

## 11.5 Delete Employee Testing

**File:**

```text
7-orangehrm-delete.cy.js
```

**Test Case:**

```text
TC-DELETE-001
```

Tujuan:

Memastikan administrator dapat menghapus data karyawan yang telah terdaftar.

Tahapan pengujian:

1. Login ke OrangeHRM.
2. Membuka halaman Employee List.
3. Mencari karyawan berdasarkan Employee ID.
4. Memastikan data ditemukan.
5. Menekan tombol Delete pada baris karyawan.
6. Memastikan dialog konfirmasi muncul.
7. Menekan tombol Yes, Delete.
8. Memastikan data tidak lagi ditemukan pada daftar karyawan.

Hasil yang diharapkan:

Data karyawan berhasil dihapus dari sistem dan tidak lagi muncul dalam hasil pencarian.

**Penting:** Pengujian Delete bersifat menghapus data. Gunakan data pengujian yang memang disediakan untuk proses tersebut.

---

# 12. Memahami Hasil Pengujian

Cypress menyediakan hasil pengujian yang dapat digunakan untuk mengevaluasi apakah setiap test case berhasil dijalankan.

## 12.1 Passed

Status Passed menunjukkan bahwa seluruh langkah dan assertion dalam test case berhasil dijalankan sesuai kondisi yang diharapkan.

Contoh:

```text
✓ TC-LOGIN-001
✓ TC-CREATE-001
✓ TC-READ-001
✓ TC-UPDATE-001
✓ TC-DELETE-001
```

Artinya, test case yang ditampilkan telah berhasil dieksekusi.

## 12.2 Failed

Status Failed menunjukkan terdapat langkah pengujian atau assertion yang tidak memenuhi kondisi yang ditentukan.

Contoh:

```text
✗ TC-READ-001
```

Kegagalan dapat disebabkan oleh:

- Data karyawan tidak ditemukan.
- Elemen halaman tidak tersedia.
- Selector tidak sesuai.
- Halaman belum selesai dimuat.
- Kondisi aplikasi tidak sesuai dengan ekspektasi.

Status Failed tidak selalu berarti aplikasi OrangeHRM mengalami kerusakan. Kegagalan juga dapat berasal dari test script, data pengujian, atau kondisi lingkungan.

## 12.3 Assertion

Assertion merupakan mekanisme untuk memastikan suatu kondisi terpenuhi.

Contoh:

```javascript
cy.url().should('include', '/dashboard/index');
```

Kode tersebut memverifikasi bahwa URL halaman mengandung `/dashboard/index`.

Contoh lainnya:

```javascript
cy.contains('Dashboard').should('be.visible');
```

Kode tersebut memastikan teks Dashboard terlihat pada halaman.

## 12.4 Cypress Test Runner

Pada Interactive Mode, Cypress menyediakan beberapa informasi:

| Komponen | Fungsi |
|---|---|
| Test Specs | Menampilkan daftar file pengujian |
| Command Log | Menampilkan perintah yang dijalankan |
| Application Preview | Menampilkan aplikasi yang sedang diuji |
| Assertion Result | Menampilkan hasil pemeriksaan |
| Error Details | Menampilkan informasi ketika terjadi kegagalan |

---

# 13. Mengelola Repository dan Sinkronisasi Kode

Karena proyek dikerjakan secara berkelompok, setiap anggota perlu memahami cara mengambil pembaruan dan menjaga konsistensi source code.

## 13.1 Mengambil Perubahan Terbaru

Sebelum memulai pekerjaan, anggota kelompok disarankan mengambil perubahan terbaru dari GitHub.

Jalankan:

```bash
git pull origin main
npm install
```

Perintah tersebut digunakan untuk mengambil dan menggabungkan perubahan dari branch main. `npm install` dijalankan ulang karena perubahan terbaru bisa mengubah `package.json` atau `package-lock.json`.

Alur lengkapnya ada di [README utama: Update ke versi terbaru](../README.md#update-ke-versi-terbaru). Di sana dijelaskan cara mengecek apakah repo tertinggal (`git fetch` lalu `git status`), apa yang harus dilakukan kalau `git pull` menolak (misalnya muncul `Please commit your changes or stash them` atau `Need to specify how to reconcile divergent branches`), dan cara memastikan update berhasil. Langkah-langkahnya sengaja tidak disalin ke panduan ini supaya hanya ada satu versi.

## 13.2 Memeriksa Status Repository

Jalankan:

```bash
git status
```

Perintah tersebut menampilkan perubahan file yang belum disimpan ke repository.

## 13.3 Menambahkan Perubahan

Jika anggota kelompok memiliki perubahan kode yang perlu disimpan:

```bash
git add .
```

## 13.4 Membuat Commit

Jalankan:

```bash
git commit -m "deskripsi perubahan"
```

Contoh:

```bash
git commit -m "update test case login"
```

## 13.5 Mengirim Perubahan ke GitHub

Jalankan:

```bash
git push origin main
```

**Catatan:** Anggota kelompok harus memiliki izin yang sesuai pada repository sebelum melakukan push. Apabila tidak memiliki izin, perubahan dapat dikirim melalui Pull Request dari fork repository.

## 13.6 Menjaga Konsistensi Kode

Untuk menghindari konflik pekerjaan, perhatikan beberapa hal berikut:

1. Jangan mengubah file pengujian milik anggota lain tanpa koordinasi.
2. Lakukan pull sebelum mulai mengerjakan perubahan.
3. Gunakan format penamaan file yang konsisten.
4. Jangan mengunggah folder `node_modules/`.
5. Jangan mengubah konfigurasi utama tanpa persetujuan tim.
6. Pastikan perubahan telah diuji sebelum dikirim ke GitHub.

---

# 14. Troubleshooting

Bagian ini berisi solusi untuk permasalahan yang mungkin ditemukan saat melakukan instalasi maupun menjalankan proyek.

## 14.1 Git Tidak Dikenali

Pesan error:

```text
'git' is not recognized as an internal or external command
```

Penyebab:

Git belum terinstal atau belum terdaftar dalam PATH Windows.

Solusi:

1. Pastikan Git sudah diinstal.
2. Periksa konfigurasi PATH.
3. Tutup terminal.
4. Buka kembali terminal.
5. Jalankan:

```bash
git --version
```

## 14.2 Node.js Tidak Dikenali

Pesan error:

```text
'node' is not recognized
```

Penyebab:

Node.js belum terinstal atau konfigurasi PATH belum terbaca.

Solusi:

1. Instal Node.js LTS.
2. Pastikan opsi penambahan PATH telah dikonfigurasi.
3. Buka kembali terminal.
4. Jalankan:

```bash
node -v
```

## 14.3 npm Tidak Dikenali

Pesan error:

```text
'npm' is not recognized
```

Solusi:

1. Pastikan instalasi Node.js berhasil.
2. Periksa konfigurasi PATH.
3. Buka terminal baru.
4. Jalankan:

```bash
npm -v
```

## 14.4 Cypress Tidak Ditemukan

Pesan error:

```text
Cannot find module 'cypress'
```

Penyebab:

Dependency proyek belum terinstal atau proses instalasi tidak selesai.

Solusi:

Pastikan berada di direktori proyek, kemudian jalankan:

```bash
npm install
```

## 14.5 Cypress Tidak Dapat Dibuka

Jika Cypress gagal dibuka, lakukan pemeriksaan:

```bash
npx cypress verify
```

Jika diperlukan, jalankan:

```bash
npx cypress install
```

Kemudian coba kembali:

```bash
npx cypress open
```

Pastikan koneksi internet tersedia apabila binary Cypress belum pernah diunduh.

## 14.6 Aplikasi OrangeHRM Tidak Dapat Diakses

Penyebab:

- Koneksi internet terputus.
- Server OrangeHRM sedang mengalami gangguan.
- Website demo sedang tidak tersedia.

Solusi:

1. Periksa koneksi internet.
2. Buka OrangeHRM melalui browser.
3. Pastikan halaman login dapat ditampilkan.
4. Jalankan kembali Cypress setelah aplikasi dapat diakses.

## 14.7 Test Case Gagal karena Data Tidak Ditemukan

Setiap tes yang membutuhkan data karyawan membuat karyawan ujinya sendiri dan menghapusnya kembali setelah selesai, jadi Employee ID **tidak perlu** disesuaikan di test script.

Penyebab:

- Request pembuatan data uji gagal atau terlalu lama karena koneksi lambat.
- Situs demo sedang di-reset atau tidak stabil saat tes berjalan.
- Data demo dipakai bersama, sehingga kondisinya bisa berubah sewaktu-waktu.

Solusi:

1. Jalankan ulang file tes yang gagal saja, misalnya:

   ```bash
   npx cypress run --browser edge --spec "cypress/e2e/5-orangehrm-read.cy.js"
   ```

2. Jika masih gagal, periksa koneksi internet.
3. Buka https://opensource-demo.orangehrmlive.com/ di browser, lalu pastikan halaman login dan modul PIM dapat dibuka.
4. Jika situs demo sedang bermasalah, tunggu beberapa saat, lalu jalankan ulang file tesnya.

## 14.8 Test Case Gagal karena Element Tidak Ditemukan

Contoh pesan:

```text
Timed out retrying:
Expected to find element,
but never found it.
```

Penyebab:

- Selector tidak sesuai dengan struktur halaman.
- Elemen belum dimuat.
- Halaman belum selesai diproses.
- Kondisi aplikasi berubah.

Solusi:

1. Periksa selector pada file pengujian.
2. Periksa kembali halaman menggunakan browser.
3. Pastikan elemen yang dicari benar-benar tersedia.
4. Gunakan selector yang sesuai dengan struktur HTML aplikasi.
5. Jalankan ulang test case.

## 14.9 Dependency Mengalami Konflik

Jika instalasi dependency bermasalah, coba instal ulang menggunakan lockfile:

```bash
npm ci
```

Perintah tersebut akan menginstal dependency berdasarkan `package-lock.json`.

**Perhatian:** Perintah ini akan menghapus dan membangun ulang folder `node_modules/`. Pastikan tidak ada perubahan dependency lokal yang belum disimpan.

---

# 15. Checklist Persiapan Anggota Kelompok

Gunakan checklist berikut untuk memastikan seluruh persiapan telah dilakukan.

## 15.1 Persiapan Software

- [ ] Git berhasil diinstal.
- [ ] Node.js LTS berhasil diinstal.
- [ ] npm dapat dijalankan.
- [ ] Visual Studio Code berhasil diinstal.
- [ ] Microsoft Edge atau Google Chrome tersedia.

## 15.2 Persiapan Repository

- [ ] Repository GitHub berhasil dibuka.
- [ ] Repository berhasil di-clone.
- [ ] Kalau repository sudah lama di-clone: setelah `git fetch`, perintah `git status` menampilkan `Your branch is up to date with 'origin/main'`. Kalau tertinggal, ikuti [Update ke versi terbaru](../README.md#update-ke-versi-terbaru).
- [ ] Folder proyek berhasil dibuka di VS Code.
- [ ] File `package.json` tersedia.
- [ ] File `package-lock.json` tersedia.
- [ ] File `cypress.config.js` tersedia.

## 15.3 Persiapan Dependency

- [ ] Perintah `npm install` berhasil.
- [ ] Folder `node_modules/` terbentuk.
- [ ] Perintah `npx cypress version` berhasil.
- [ ] Perintah `npx cypress verify` berhasil.

## 15.4 Persiapan Pengujian

- [ ] OrangeHRM Demo dapat diakses.
- [ ] Cypress Test Runner dapat dibuka.
- [ ] Browser berhasil dikenali Cypress.
- [ ] Daftar test case tampil.
- [ ] Salah satu test case berhasil dijalankan.

## 15.5 Persiapan Dokumentasi

- [ ] Memahami fungsi masing-masing test case.
- [ ] Memahami cara menjalankan pengujian.
- [ ] Memahami hasil Passed dan Failed.
- [ ] Mengetahui cara mengambil pembaruan dari GitHub.
- [ ] Mengetahui cara mengatasi permasalahan umum.

---

# 16. Tim Pengembang

Proyek ini disusun oleh Kelompok 1 sebagai bagian dari pelaksanaan tugas mata kuliah Software Quality Assurance (SQA).

| No. | NIM | Nama Anggota |
|---|---|---|
| 1 | 20240801059 | Adelia Rizky Cantika |
| 2 | 20240801157 | Dafa Rafi Nur Wansyah |
| 3 | 20240801102 | Ilham Firmansyah |
| 4 | 20240801234 | Muhammad Aditya |
| 5 | 20240801165 | Angga Aditya Nugraha |
| 6 | 20240801168 | Saelendra Farell Syahbana |

**Repository GitHub:**

https://github.com/illhammf/sqa-orangehrm-cypress

**Target Application:**

https://opensource-demo.orangehrmlive.com/

---

# Penutup

Panduan instalasi dan konfigurasi environment ini disusun untuk membantu seluruh anggota Kelompok 1 dalam mempersiapkan perangkat masing-masing sebelum menjalankan proyek pengujian otomatis.

Dengan mengikuti seluruh tahapan yang telah dijelaskan, setiap anggota diharapkan dapat melakukan instalasi perangkat lunak, mengambil source code dari GitHub, menginstal dependency, menjalankan Cypress, serta memahami proses pengujian otomatis pada aplikasi OrangeHRM.

Dokumentasi ini juga diharapkan dapat menjadi referensi teknis selama proses pengembangan dan pelaksanaan pengujian regresi otomatis, sehingga seluruh anggota kelompok dapat bekerja menggunakan source code dan konfigurasi proyek yang konsisten.

**Kelompok 1 – Software Quality Assurance (SQA)**