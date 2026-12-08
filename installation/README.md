# Panduan Instalasi dan Persiapan Environment
## OrangeHRM – Software Quality Assurance Testing

Dokumen ini merupakan panduan instalasi dan konfigurasi lingkungan pengembangan (*development environment*) untuk menjalankan proyek **Automated Software Testing pada OrangeHRM menggunakan Cypress**.

Panduan ini ditujukan kepada seluruh anggota Kelompok 1 agar dapat melakukan instalasi, konfigurasi, dan menjalankan pengujian otomatis secara mandiri pada perangkat masing-masing.

---

## 1. Persyaratan Sistem (System Requirements)

Sebelum melakukan instalasi, pastikan laptop telah memenuhi persyaratan berikut.

### 1.1 Perangkat Keras

| Komponen | Persyaratan Minimum | Rekomendasi |
|---|---|---|
| Processor | Dual Core | Intel Core i3 / AMD Ryzen 3 atau lebih tinggi |
| RAM | 4 GB | 8 GB atau lebih |
| Storage | 2 GB ruang kosong | 5 GB ruang kosong |
| Sistem Operasi | Windows 10 | Windows 11 64-bit |
| Koneksi Internet | Dibutuhkan | Stabil |

### 1.2 Perangkat Lunak

Beberapa perangkat lunak yang perlu disiapkan:

| No. | Software | Fungsi |
|---|---|---|
| 1 | Git | Mengunduh repository dari GitHub dan mengelola kode sumber |
| 2 | Node.js (LTS) | Menjalankan JavaScript dan lingkungan Node.js |
| 3 | npm | Mengelola dan menginstal dependency proyek |
| 4 | Visual Studio Code | Editor kode untuk membuka dan mengelola proyek |
| 5 | Microsoft Edge / Google Chrome | Browser untuk menjalankan aplikasi OrangeHRM |
| 6 | Cypress | Framework untuk menjalankan pengujian otomatis E2E |

**Catatan:** Cypress merupakan dependency proyek. Apabila sudah tercantum dalam `package.json`, Cypress tidak perlu diunduh dan diinstal secara terpisah.

---

## 2. Mengunduh dan Menginstal Software

### 2.1 Git

Git digunakan untuk mengambil repository proyek dari GitHub ke komputer masing-masing anggota.

Download melalui:

https://git-scm.com/downloads

Langkah instalasi:

1. Buka website Git.
2. Pilih sistem operasi Windows.
3. Unduh installer Git.
4. Jalankan installer.
5. Ikuti petunjuk instalasi hingga selesai.
6. Buka Command Prompt atau terminal VS Code.
7. Periksa apakah Git berhasil terinstal.

Jalankan perintah:

```bash
git --version
```

Jika berhasil, terminal akan menampilkan versi Git yang terinstal.

### 2.2 Node.js dan npm

Node.js digunakan sebagai runtime JavaScript, sedangkan npm digunakan untuk mengelola dependency yang dibutuhkan proyek.

Download melalui:

https://nodejs.org/

Langkah instalasi:

1. Buka website resmi Node.js.
2. Pilih versi LTS.
3. Unduh installer Windows.
4. Jalankan installer.
5. Ikuti proses instalasi hingga selesai.
6. Tutup dan buka kembali terminal.
7. Periksa instalasi Node.js dan npm.

Jalankan:

```bash
node -v
npm -v
```

Jika keduanya menampilkan nomor versi, berarti instalasi berhasil.

### 2.3 Visual Studio Code

Visual Studio Code digunakan sebagai editor untuk membuka source code, mengelola file pengujian Cypress, dan menjalankan perintah melalui terminal.

Download melalui:

https://code.visualstudio.com/

Langkah instalasi:

1. Buka website Visual Studio Code.
2. Download installer sesuai sistem operasi.
3. Jalankan installer.
4. Ikuti proses instalasi.
5. Buka Visual Studio Code setelah selesai.

Extension yang direkomendasikan:

- Cypress Helper (opsional).
- Prettier - Code Formatter (opsional).

Extension tersebut hanya membantu proses pengembangan dan bukan persyaratan wajib untuk menjalankan proyek.

### 2.4 Browser

Proyek ini menggunakan aplikasi web OrangeHRM sebagai objek pengujian.

Browser yang dapat digunakan:

- Microsoft Edge
- Google Chrome

Pastikan browser telah terinstal dan dapat mengakses internet.

---

## 3. Clone Repository dari GitHub

Setelah semua perangkat lunak terinstal, langkah berikutnya adalah mengambil source code proyek dari GitHub.

### 3.1 Membuka Repository

Kunjungi repository proyek:

https://github.com/illhammf/sqa-orangehrm-cypress

Repository ini berisi seluruh source code, konfigurasi Cypress, test case, serta dokumentasi yang diperlukan untuk menjalankan pengujian.

### 3.2 Clone Repository

Buka terminal pada laptop masing-masing.

Tentukan folder tempat menyimpan proyek. Contohnya:

```bash
cd Documents
```

Kemudian jalankan:

```bash
git clone https://github.com/illhammf/sqa-orangehrm-cypress.git
```

Tunggu hingga proses pengunduhan selesai.

### 3.3 Masuk ke Folder Proyek

Setelah proses clone selesai, masuk ke direktori proyek:

```bash
cd sqa-orangehrm-cypress
```

Periksa isi direktori:

```bash
dir
```

Pastikan terdapat beberapa file dan folder utama seperti:

- `cypress/`
- `docs/`
- `cypress.config.js`
- `package.json`
- `package-lock.json`
- `README.md`

**Penting:** Folder `node_modules` tidak perlu diunduh dari GitHub. Folder tersebut akan dibuat secara otomatis melalui proses instalasi dependency.

---

## 4. Instalasi Dependency Proyek

Setelah repository berhasil di-clone, langkah berikutnya adalah menginstal seluruh dependency yang dibutuhkan.

Pastikan terminal berada di dalam folder utama proyek.

Jalankan:

```bash
npm install
```

Perintah tersebut akan membaca konfigurasi pada `package.json` dan mengunduh dependency yang diperlukan.

Dependency yang digunakan dalam proyek ini meliputi:

| Dependency | Fungsi |
|---|---|
| Cypress | Framework utama untuk pengujian otomatis End-to-End |
| JavaScript | Bahasa pemrograman untuk membuat test script |
| Node.js | Runtime untuk menjalankan proyek |
| npm | Pengelola dependency proyek |

Setelah instalasi selesai, npm akan membuat folder:

```text
node_modules/
```

Folder tersebut berisi seluruh package yang dibutuhkan untuk menjalankan proyek.

**Catatan:** Gunakan `npm install` untuk instalasi awal pada laptop anggota kelompok. Apabila ingin menginstal berdasarkan dependency yang terkunci pada `package-lock.json` secara konsisten, dapat menggunakan:

```bash
npm ci
```

Gunakan salah satu metode instalasi tersebut, bukan keduanya secara berurutan tanpa kebutuhan khusus.

---

## 5. Konfigurasi Cypress

Cypress merupakan framework utama yang digunakan untuk melakukan pengujian otomatis pada aplikasi OrangeHRM.

Konfigurasi utama proyek berada pada:

```text
cypress.config.js
```

Contoh konfigurasi yang digunakan:

```javascript
const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://opensource-demo.orangehrmlive.com',
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/e2e.js',
  },
});
```

Keterangan:

| Konfigurasi | Fungsi |
|---|---|
| `baseUrl` | Menentukan alamat aplikasi OrangeHRM yang menjadi objek pengujian |
| `specPattern` | Menentukan lokasi file pengujian Cypress |
| `supportFile` | Menentukan file konfigurasi pendukung pengujian |

Pastikan konfigurasi pada laptop masing-masing sesuai dengan file konfigurasi yang tersedia di repository.

---

## 6. Menjalankan Cypress

Setelah instalasi dependency dan konfigurasi selesai, proyek sudah dapat dijalankan.

Terdapat dua metode untuk menjalankan Cypress.

### 6.1 Menjalankan Cypress dengan GUI (Interactive Mode)

Metode ini digunakan untuk melihat proses pengujian secara langsung melalui Cypress Test Runner.

Jalankan:

```bash
npx cypress open
```

Kemudian:

1. Tunggu hingga Cypress terbuka.
2. Pilih **E2E Testing**.
3. Pilih browser yang tersedia.
4. Klik **Start E2E Testing**.
5. Cypress akan menampilkan daftar file pengujian.
6. Pilih file pengujian yang ingin dijalankan.

File pengujian yang tersedia:

| File | Skenario Pengujian |
|---|---|
| `3-orangehrm-login.cy.js` | Pengujian Login |
| `4-orangehrm-create.cy.js` | Pengujian Create Employee |
| `5-orangehrm-read.cy.js` | Pengujian Read Employee |
| `6-orangehrm-update.cy.js` | Pengujian Update Employee |
| `7-orangehrm-delete.cy.js` | Pengujian Delete Employee |

### 6.2 Menjalankan Cypress dengan CLI (Headless Mode)

Metode ini digunakan untuk menjalankan pengujian melalui terminal tanpa membuka Cypress Test Runner.

Menjalankan seluruh test case:

```bash
npx cypress run
```

Menjalankan satu file pengujian:

```bash
npx cypress run --spec "cypress/e2e/3-orangehrm-login.cy.js"
```

Contoh menjalankan pengujian Create Employee:

```bash
npx cypress run --spec "cypress/e2e/4-orangehrm-create.cy.js"
```

Metode CLI berguna untuk melakukan pengujian berulang dan melihat hasil pengujian melalui terminal.

---

## 7. Objek Pengujian (Testing Environment)

Aplikasi yang digunakan sebagai objek pengujian adalah OrangeHRM Open Source Demo.

Alamat aplikasi:

https://opensource-demo.orangehrmlive.com/

Aplikasi ini merupakan sistem manajemen sumber daya manusia yang memiliki berbagai modul, termasuk PIM (Personal Information Management).

Modul PIM digunakan sebagai fokus utama pengujian CRUD pada proyek ini.

### 7.1 Akun Pengujian

Proyek menggunakan akun demo administrator OrangeHRM.

| Informasi | Nilai |
|---|---|
| Username | Admin |
| Password | admin123 |
| Aplikasi | OrangeHRM Open Source Demo |

Akun tersebut merupakan kredensial demo publik yang digunakan untuk pengujian pada aplikasi target, bukan akun pribadi anggota kelompok.

### 7.2 Skenario Pengujian

Pengujian dilakukan terhadap beberapa fungsi utama:

1. **Login:** Memastikan administrator dapat masuk ke sistem menggunakan kredensial yang valid.
2. **Create:** Memastikan administrator dapat menambahkan data karyawan baru.
3. **Read:** Memastikan data karyawan dapat dicari dan ditampilkan berdasarkan Employee ID.
4. **Update:** Memastikan informasi karyawan dapat diperbarui.
5. **Delete:** Memastikan data karyawan dapat dihapus melalui proses konfirmasi.

---

## 8. Struktur File Pengujian

Berikut merupakan bagian penting dari direktori proyek:

```text
sqa-orangehrm-cypress/
│
├── cypress/
│   ├── e2e/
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
│   ├── report/
│   └── screenshots/
│       ├── 01-login.png
│       ├── 02-create-employee.png
│       ├── 03-read-employee.png
│       ├── 04-update-employee.png
│       └── 05-delete-employee.png
│
├── cypress.config.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

Keterangan:

- `cypress/e2e/`: Menyimpan seluruh file pengujian otomatis.
- `cypress/fixtures/`: Menyimpan data pendukung pengujian.
- `cypress/support/`: Menyimpan konfigurasi dan perintah pendukung Cypress.
- `docs/report/`: Menyimpan dokumentasi laporan proyek.
- `docs/screenshots/`: Menyimpan bukti visual hasil pengujian.
- `cypress.config.js`: Menyimpan konfigurasi Cypress.
- `package.json`: Menyimpan informasi proyek dan dependency.
- `package-lock.json`: Mengunci versi dependency yang digunakan.

---

## 9. Troubleshooting (Permasalahan Umum)

Berikut beberapa permasalahan yang mungkin ditemukan ketika melakukan instalasi atau menjalankan proyek.

### 9.1 Perintah Git Tidak Dikenali

Contoh:

```text
'git' is not recognized as an internal or external command
```

Penyebab:
Git belum terinstal atau belum terdaftar pada PATH Windows.

Solusi:
1. Instal Git melalui website resminya.
2. Pastikan opsi penambahan Git ke PATH telah dikonfigurasi.
3. Buka kembali terminal.
4. Jalankan `git --version`.

### 9.2 Perintah Node.js atau npm Tidak Dikenali

Contoh:

```text
'node' is not recognized
```

Penyebab:
Node.js belum terinstal atau konfigurasi PATH belum terbaca.

Solusi:
1. Instal Node.js versi LTS.
2. Tutup dan buka kembali terminal.
3. Jalankan `node -v` dan `npm -v`.

### 9.3 Dependency Belum Terinstal

Contoh:

```text
Cannot find module 'cypress'
```

Penyebab:
Dependency proyek belum diinstal atau proses instalasi gagal.

Solusi:

```bash
npm install
```

### 9.4 Cypress Tidak Dapat Dibuka

Jika Cypress tidak dapat dijalankan, coba periksa instalasi dependency.

Jalankan:

```bash
npx cypress verify
```

Kemudian coba kembali:

```bash
npx cypress open
```

### 9.5 Aplikasi OrangeHRM Tidak Dapat Diakses

Penyebab yang mungkin:
- Koneksi internet bermasalah.
- Website demo sedang mengalami gangguan.
- Server OrangeHRM sedang tidak tersedia.

Solusi:
1. Periksa koneksi internet.
2. Buka alamat OrangeHRM melalui browser.
3. Pastikan website dapat diakses.
4. Jalankan ulang pengujian setelah aplikasi tersedia.

### 9.6 Pengujian Gagal karena Data Karyawan Tidak Ditemukan

Penyebab yang mungkin:
- Employee ID tidak sesuai dengan data yang tersedia.
- Data karyawan belum berhasil dibuat.
- Data sebelumnya sudah dihapus.
- Data pengujian berubah atau tidak tersedia pada lingkungan demo.

Solusi:
1. Pastikan proses Create Employee berhasil.
2. Catat Employee ID yang dihasilkan.
3. Gunakan Employee ID yang sama pada skenario Read, Update, dan Delete.
4. Perhatikan urutan pelaksanaan pengujian CRUD.

---

## 10. Alur Persiapan untuk Seluruh Anggota Kelompok

Agar seluruh anggota dapat menjalankan proyek dengan lingkungan yang sama, ikuti urutan berikut:

- [ ] Menginstal Git.
- [ ] Menginstal Node.js versi LTS.
- [ ] Memastikan npm dapat digunakan.
- [ ] Menginstal Visual Studio Code.
- [ ] Memastikan browser Microsoft Edge atau Google Chrome tersedia.
- [ ] Melakukan clone repository GitHub.
- [ ] Masuk ke direktori proyek.
- [ ] Menjalankan `npm install`.
- [ ] Memastikan konfigurasi Cypress tersedia.
- [ ] Memastikan aplikasi OrangeHRM dapat diakses.
- [ ] Menjalankan `npx cypress open`.
- [ ] Mencoba menjalankan salah satu file pengujian.
- [ ] Memastikan hasil pengujian muncul pada Cypress Test Runner.

---

## 11. Catatan Penting

1. Seluruh anggota kelompok wajib melakukan instalasi dependency pada laptop masing-masing.
2. Tidak perlu mengunduh folder `node_modules` dari GitHub karena folder tersebut dihasilkan melalui `npm install`.
3. Gunakan repository GitHub yang sama sebagai sumber kode utama.
4. Jangan mengubah konfigurasi atau test case tanpa koordinasi dengan anggota kelompok.
5. Pastikan aplikasi OrangeHRM dapat diakses sebelum menjalankan pengujian.
6. Data pada aplikasi demo dapat berubah sewaktu-waktu karena digunakan bersama oleh banyak pengguna.
7. Keberhasilan pengujian pada satu laptop tidak selalu menjamin hasil yang sama pada laptop lain, terutama jika kondisi aplikasi demo atau data pengujian telah berubah.

---

## 12. Informasi Proyek

**Mata Kuliah:** Software Quality Assurance (SQA)

**Nama Proyek:** Automated Software Testing pada OrangeHRM Menggunakan Cypress

**Kelompok:** Kelompok 1

**Repository GitHub:**

https://github.com/illhammf/sqa-orangehrm-cypress

**Anggota Kelompok:**

1. 20240801059 – Adelia Rizky Cantika
2. 20240801157 – Dafa Rafi Nur Wansyah
3. 20240801102 – Ilham Firmansyah
4. 20240801234 – Muhammad Aditya
5. 20240801165 – Angga Aditya Nugraha
6. 20240801168 – Saelendra Farell Syahbana

---

**Dokumen ini disusun sebagai panduan instalasi dan persiapan lingkungan pengujian untuk mendukung pelaksanaan proyek Software Quality Assurance pada seluruh perangkat anggota Kelompok 1.**