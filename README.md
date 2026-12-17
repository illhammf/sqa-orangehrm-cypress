# OrangeHRM - Software Quality Assurance Testing

## Mulai Cepat

Bagian ini untuk kamu yang baru pertama kali membuka repo ini. Ikuti langkahnya dari atas ke bawah. Penjelasan lengkapnya ada di bagian 1–15 (lihat [Daftar Isi](#daftar-isi)).

**Yang perlu disiapkan:**

- **Git**, untuk mengambil kode dari GitHub. Cek dengan `git --version`.
- **Node.js versi 22, 24, atau 26 ke atas.** Cek dengan `node -v`. Versi 23 dan 25 tidak didukung oleh Cypress 16.2.1. Tim memakai Node.js 24.
- **Microsoft Edge**, browser yang dipakai untuk hasil resmi.

Semua perintah di bawah ditulis untuk **Windows PowerShell**. Ketik atau tempel **satu baris**, tekan Enter, tunggu sampai selesai, lalu lanjut ke baris berikutnya.

**Pilih jalurmu:**

| Kondisimu | Ikuti bagian |
|---|---|
| Belum punya repo ini di komputer | [Clone baru](#clone-baru) |
| Sudah pernah clone | [Update ke versi terbaru](#update-ke-versi-terbaru) |

### Clone baru

```powershell
git clone https://github.com/illhammf/sqa-orangehrm-cypress.git
cd sqa-orangehrm-cypress
npm install
npx cypress verify
npm run cy:open
```

| Perintah | Fungsinya |
|---|---|
| `git clone https://github.com/illhammf/sqa-orangehrm-cypress.git` | Menyalin seluruh repo dari GitHub ke folder baru bernama `sqa-orangehrm-cypress`. |
| `cd sqa-orangehrm-cypress` | Masuk ke folder repo, karena semua perintah berikutnya harus dijalankan dari dalam folder ini. |
| `npm install` | Mengunduh Cypress dan dependency lain sesuai versi yang tercatat di `package-lock.json`. |
| `npx cypress verify` | Memastikan aplikasi Cypress sudah terpasang dan bisa berjalan. Hasil yang benar diakhiri `Verified Cypress!`. |
| `npm run cy:open` | Membuka Cypress Runner, tempat memilih file tes dan menonton tesnya berjalan. |

Di Cypress Runner, pilih **E2E Testing**, pilih **Edge**, klik **Start E2E Testing**, lalu klik file tes yang ingin dijalankan. Penjelasan lengkapnya ada di [bagian 7.6](#76-membuka-cypress-runner).

Dua pesan saat `npm install` ini wajar:

- `npm warn install-scripts ... cypress@16.2.1 (postinstall: ...)` hanya pemberitahuan dari npm. Sudah dicek di npm 11.19: skrip pemasang Cypress tetap berjalan, dan `npx cypress verify` memastikannya.
- `... vulnerabilities` (saat dicek: 1 high dan 1 critical) berasal dari dependency di dalam Cypress (`cross-spawn` dan `ws`), bukan dari kode tes. Jangan jalankan `npm audit fix` sendiri, karena perintah itu mengubah `package-lock.json` sehingga versimu berbeda dengan anggota lain.

### Menjalankan tes

```powershell
npm test
npm run test:positif
npm run test:negatif
npx cypress run --browser edge --spec "cypress/e2e/3-orangehrm-login.cy.js"
```

| Perintah | Yang dijalankan |
|---|---|
| `npm test` | Semua tes kelompok: file 3–12, berisi 33 tes |
| `npm run test:positif` | Tes positif saja: file 3–7 |
| `npm run test:negatif` | Tes negatif saja: file 8–12 |
| `npx cypress run --browser edge --spec "cypress/e2e/3-orangehrm-login.cy.js"` | Satu file saja di Microsoft Edge. Ganti nama filenya sesuai tes yang ingin dijalankan |

- Tiga perintah `npm` memakai Electron, browser bawaan Cypress. Run lengkap butuh sekitar 12 menit atau lebih, tergantung koneksi.
- Di Edge, jalankan **satu file per perintah**. Cypress 16.2.1 crash di Edge 159 (`Error: * is not a valid URL`) begitu berpindah ke file kedua (lihat [bagian 12](#12-kendala-dan-penyelesaian)).
- Untuk merekam video, tambahkan `--config video=true` di akhir perintah. Videonya tersimpan di folder `cypress/videos/`.

> [!IMPORTANT]
> **Hasil normal: 33 tes, 28 PASS, 5 FAIL.** Lima tes yang merah memang menemukan bug di OrangeHRM. Itu bukan tanda instalasimu gagal. Karena itu juga `npm test` berakhir dengan exit code bukan 0. Kelima tes itu:
>
> - `TC-LOGIN-N08`: [BUG-01, tidak ada pembatasan percobaan login](docs/laporan-hasil-pengujian.md#bug-01--tidak-ada-pembatasan-percobaan-login-brute-force--high--p1)
> - `TC-UPDATE-N06`: [BUG-02, Employee ID bisa ganda lewat halaman edit](docs/laporan-hasil-pengujian.md#bug-02--employee-id-bisa-ganda-lewat-halaman-edit--high--p1)
> - `TC-UPDATE-N04`: [BUG-03, tanggal lahir di masa depan diterima](docs/laporan-hasil-pengujian.md#bug-03--tanggal-lahir-di-masa-depan-diterima--medium--p2)
> - `TC-CREATE-N05`: [BUG-04, nama berisi angka/simbol saja diterima](docs/laporan-hasil-pengujian.md#bug-04--nama-karyawan-boleh-berisi-angkasimbol-saja--low--p3)
> - `TC-READ-N02`: [BUG-05, spasi di pencarian Employee ID tidak dirapikan](docs/laporan-hasil-pengujian.md#bug-05--spasi-di-kolom-pencarian-employee-id-tidak-dirapikan--low--p3)
>
> Bukti foto setiap bug ada di [bagian 9.6](#96-daftar-bukti-foto-pengujian). Kalau ada tes merah **di luar** lima ini, jalankan ulang file itu dulu. Situs demo dipakai banyak orang dan kadang lambat, sehingga login bisa melewati batas waktu 10 detik.

> [!NOTE]
> Situs demo di-reset secara berkala. Tepat setelah reset, jumlah karyawannya bisa 50 atau kurang, padahal BUG-02 hanya muncul kalau ada lebih dari 50 karyawan. Dalam kondisi itu `TC-UPDATE-N06` berhenti dengan pesan yang diawali `PRASYARAT:`. Cypress tetap menampilkannya merah, tetapi tes ini dicatat **Blocked** (prasyaratnya tidak terpenuhi), bukan PASS dan bukan bug. Coba jalankan ulang file 11 beberapa saat kemudian, karena pengguna lain biasanya menambah karyawan lagi. Pada 17 Desember 2026, jumlahnya naik dari 38 menjadi 101 dalam sekitar 20 menit.

### Update ke versi terbaru

Ikuti bagian ini kalau kamu sudah pernah clone repo ini dan ingin mengambil perubahan terbaru dari GitHub. Semua perintah dijalankan dari dalam folder repo (misalnya setelah `cd sqa-orangehrm-cypress`).

#### Langkah 1: Cek apakah repomu tertinggal

```powershell
git fetch
git status
```

- `git fetch` mengambil kabar terbaru dari GitHub tanpa mengubah satu file pun di komputermu.
- `git status` membandingkan repomu dengan GitHub dan menampilkan file yang sedang kamu ubah.

| Yang muncul di `git status` | Artinya |
|---|---|
| `Your branch is behind 'origin/main' by 2 commits, and can be fast-forwarded.` | Repomu tertinggal (di contoh ini 2 commit). Lanjut ke langkah 2. |
| `Your branch is up to date with 'origin/main'.` | Repomu sudah versi terbaru. Tidak perlu melakukan apa-apa. |
| `fatal: not a git repository` | Folder ini bukan hasil `git clone`. Langsung ke [C. Clone baru di folder lain](#c-clone-baru-di-folder-lain). |

#### Langkah 2: Ambil versi terbaru

Kalau kamu tidak mengubah apa pun di folder ini:

```powershell
git pull origin main
npm install
```

- `git pull origin main` mengunduh commit terbaru dari branch `main` di GitHub, lalu menggabungkannya ke folder kamu.
- `npm install` diulang karena commit baru bisa mengubah `package.json` atau `package-lock.json`, misalnya saat versi Cypress dinaikkan. Kalau dilewati, kamu menjalankan tes dengan dependency lama yang berbeda dengan anggota lain. Kalau tidak ada yang berubah, perintah ini selesai dalam beberapa detik.

Kalau kamu mengubah file yang **tidak** ikut berubah di GitHub, `git pull` tetap berhasil dan perubahanmu tetap ada. Kalau `git pull` berhenti dengan pesan, cari pesannya di tabel ini:

| Pesan yang muncul | Artinya | Yang dilakukan |
|---|---|---|
| `Please commit your changes or stash them before you merge.` | Kamu mengubah file yang juga diubah di GitHub, jadi Git tidak mau menimpanya. `git pull` dibatalkan dan belum ada yang berubah. | [A. Simpan dulu perubahanmu](#a-simpan-dulu-perubahanmu) |
| `fatal: Need to specify how to reconcile divergent branches.` | Kamu sudah punya commit sendiri, dan GitHub juga punya commit baru. | [B. Gabungkan dengan commit-mu](#b-gabungkan-dengan-commit-mu) |
| `fatal: not a git repository` | Folder ini bukan hasil `git clone`, misalnya dulu kamu mengunduh ZIP dari GitHub. | [C. Clone baru di folder lain](#c-clone-baru-di-folder-lain) |
| Kamu bingung, muncul pesan lain, atau file terasa berantakan | – | [C. Clone baru di folder lain](#c-clone-baru-di-folder-lain) |

#### A. Simpan dulu perubahanmu

Perubahanmu disimpan sementara, versi terbaru diambil, lalu perubahanmu dikembalikan:

```powershell
git stash push -u -m "perubahan lokal"
git pull origin main
git stash pop
npm install
```

- `git stash push -u -m "perubahan lokal"` menyimpan sementara semua perubahanmu, termasuk file baru (`-u`), dengan label `perubahan lokal`, lalu mengembalikan folder ke keadaan commit terakhir.
- `git pull origin main` mengambil versi terbaru dari GitHub. Sekarang tidak ada lagi yang menghalanginya.
- `git stash pop` mengembalikan perubahanmu di atas versi terbaru, lalu menghapus simpanan sementaranya.
- `npm install` menyamakan dependency, dengan alasan yang sama seperti di langkah 2.

**Kalau `git stash pop` menampilkan `CONFLICT`**, berarti kamu dan GitHub mengubah baris yang sama. Perubahanmu tidak hilang, karena Git tetap menyimpannya di daftar stash (bisa dilihat dengan `git stash list`). Cara membereskannya:

1. Jalankan `git status`. File yang bentrok tertulis di bawah `Unmerged paths` dengan keterangan `both modified`.
2. Buka file itu di VS Code. Bagian yang bentrok diapit `<<<<<<< Updated upstream` (versi GitHub) dan `>>>>>>> Stashed changes` (versi kamu). Klik **Accept Current Change** untuk memakai versi GitHub, **Accept Incoming Change** untuk memakai versi kamu, atau **Accept Both Changes** untuk memakai keduanya. Lalu simpan filenya.
3. Jalankan `git add <nama-file>` untuk menandai bahwa bentroknya sudah selesai.
4. Setelah semua file beres dan isinya sudah kamu cek, jalankan `git stash drop` untuk menghapus simpanan sementara yang sudah tidak dipakai. Kalau ragu, jangan jalankan perintah ini dulu dan tanyakan ke koordinator.

#### B. Gabungkan dengan commit-mu

Pesan `divergent branches` muncul kalau kamu sudah membuat commit sendiri yang belum ada di GitHub, sementara GitHub juga punya commit baru:

```powershell
git pull --no-rebase origin main
npm install
```

- `git pull --no-rebase origin main` mengambil commit terbaru dan menggabungkannya dengan commit-mu lewat satu *merge commit*, tanpa mengubah commit yang sudah ada.
- `npm install` menyamakan dependency, dengan alasan yang sama seperti di langkah 2.

Git bisa membuka editor untuk pesan *merge commit*. Pesan bawaannya (`Merge branch 'main' of ...`) boleh dipakai apa adanya. Kalau yang terbuka adalah Vim di terminal (ada tanda `~` di sisi kiri), ketik `:wq` lalu tekan Enter. Kalau yang terbuka Notepad atau VS Code, simpan lalu tutup jendelanya.

Kalau muncul `CONFLICT`, berhenti dulu dan tanyakan ke koordinator, atau pakai bagian C. Commit-mu tidak hilang.

#### C. Clone baru di folder lain

Ini cara paling aman kalau folder lama bukan hasil `git clone` (misalnya hasil unduh ZIP), kalau kamu bingung, atau kalau file terasa berantakan. Folder lama tidak dihapus, jadi tetap menjadi cadangan.

```powershell
cd ..
git clone https://github.com/illhammf/sqa-orangehrm-cypress.git sqa-orangehrm-cypress-baru
cd sqa-orangehrm-cypress-baru
npm install
npx cypress verify
```

- `cd ..` keluar dari folder lama ke folder di atasnya.
- `git clone ... sqa-orangehrm-cypress-baru` menyalin repo terbaru ke folder baru bernama `sqa-orangehrm-cypress-baru`, supaya tidak bertabrakan dengan folder lama.
- `cd sqa-orangehrm-cypress-baru`, `npm install`, dan `npx cypress verify` fungsinya sama seperti di [Clone baru](#clone-baru).

Kalau di folder lama ada file buatanmu yang masih diperlukan, salin manual ke folder baru. Hapus folder lama hanya setelah kamu yakin tidak ada yang tertinggal.

Jangan memakai `git reset --hard` untuk "membereskan" folder. Perintah itu membuang semua perubahan yang belum di-commit, dan perubahan itu tidak bisa dikembalikan.

#### Langkah 3: Pastikan berhasil

```powershell
git status
git log -1 --oneline
```

- `git status` harus menampilkan `Your branch is up to date with 'origin/main'.`
- `git log -1 --oneline` menampilkan commit terakhir di komputermu. Tujuh karakter di depannya (misalnya `1dd3d77`) harus sama dengan commit paling atas di [halaman commit GitHub](https://github.com/illhammf/sqa-orangehrm-cypress/commits/main).

Kalau kamu memakai bagian B, `git status` menampilkan `Your branch is ahead of 'origin/main'` karena commit-mu belum di-push. Itu wajar. Pastikan saja commit paling atas di GitHub ikut muncul di daftar `git log --oneline -10`.

---

## Daftar Isi

- [Mulai Cepat](#mulai-cepat)
  - [Clone baru](#clone-baru)
  - [Menjalankan tes](#menjalankan-tes)
  - [Update ke versi terbaru](#update-ke-versi-terbaru)
- [1. Deskripsi Proyek](#1-deskripsi-proyek)
- [2. Latar Belakang dan Tujuan Pengujian](#2-latar-belakang-dan-tujuan-pengujian)
- [3. Objek dan Ruang Lingkup Pengujian](#3-objek-dan-ruang-lingkup-pengujian)
- [4. Teknologi dan Tools yang Digunakan](#4-teknologi-dan-tools-yang-digunakan)
- [5. Arsitektur Pengujian](#5-arsitektur-pengujian)
- [6. Struktur Direktori Proyek](#6-struktur-direktori-proyek)
- [7. Persiapan dan Instalasi Lingkungan Pengujian](#7-persiapan-dan-instalasi-lingkungan-pengujian)
- [8. Implementasi Skenario Pengujian](#8-implementasi-skenario-pengujian)
- [9. Dokumentasi Screenshot Pengujian](#9-dokumentasi-screenshot-pengujian)
  - [9.6 Daftar Bukti Foto Pengujian](#96-daftar-bukti-foto-pengujian)
  - [9.7 Rekaman Video Pengujian](#97-rekaman-video-pengujian)
- [10. Hasil dan Evaluasi Pengujian](#10-hasil-dan-evaluasi-pengujian)
- [11. Konsep Software Quality Assurance yang Diterapkan](#11-konsep-software-quality-assurance-yang-diterapkan)
- [12. Kendala dan Penyelesaian](#12-kendala-dan-penyelesaian)
- [13. Tim Pengembang](#13-tim-pengembang)
- [14. Kesimpulan](#14-kesimpulan)
- [15. Referensi dan Dokumentasi](#15-referensi-dan-dokumentasi)

---

## 1. Deskripsi Proyek

Repository ini merupakan proyek pengujian perangkat lunak (*Software Testing*) yang dikembangkan untuk memenuhi tugas kelompok mata kuliah **Software Quality Assurance (SQA)**.

Proyek ini berfokus pada penerapan **Automation Testing menggunakan Cypress** terhadap aplikasi web OrangeHRM, khususnya pada modul Personnel Information Management (PIM).

OrangeHRM merupakan aplikasi berbasis web yang digunakan untuk membantu pengelolaan sumber daya manusia dalam organisasi atau perusahaan. Salah satu fungsi pentingnya adalah pengelolaan informasi karyawan, mulai dari penambahan, pencarian, perubahan, hingga penghapusan data.

Dalam proyek ini, kami melakukan pengujian terhadap lima area (Login dan CRUD), dengan skenario positif dan negatif:

1. **Login Testing** – Menguji proses autentikasi pengguna.
2. **Create Employee Testing** – Menguji proses penambahan data karyawan.
3. **Read Employee Testing** – Menguji proses pencarian dan pembacaan data karyawan.
4. **Update Employee Testing** – Menguji proses perubahan informasi karyawan.
5. **Delete Employee Testing** – Menguji proses penghapusan data karyawan.

Seluruh skenario pengujian dikembangkan menggunakan JavaScript dan dijalankan melalui Cypress End-to-End Testing.

Proyek ini tidak hanya bertujuan memastikan bahwa aplikasi dapat digunakan, tetapi juga mempelajari bagaimana proses pengujian perangkat lunak dilakukan secara sistematis, bagaimana suatu fungsi diverifikasi, serta bagaimana kemungkinan kesalahan (*bug*) dapat ditemukan melalui pengujian otomatis.

---

## 2. Latar Belakang dan Tujuan Pengujian

### 2.1 Latar Belakang

Dalam pengembangan perangkat lunak, kualitas aplikasi merupakan salah satu aspek penting yang harus diperhatikan.

Sebuah aplikasi tidak cukup hanya memiliki tampilan yang baik. Setiap fitur di dalamnya juga harus dapat berjalan sesuai dengan kebutuhan dan memberikan hasil yang benar ketika digunakan oleh pengguna.

Sebagai contoh, ketika pengguna menambahkan data karyawan, sistem harus mampu menyimpan informasi tersebut. Ketika pengguna melakukan pencarian, sistem harus menampilkan data yang sesuai. Begitu juga ketika pengguna memperbarui atau menghapus data, perubahan tersebut harus benar-benar diterapkan oleh sistem.

Proses untuk memastikan bahwa fungsi-fungsi tersebut berjalan dengan benar merupakan bagian dari Software Quality Assurance.

Pada proyek ini, kami menggunakan Cypress untuk mengotomatisasi proses pengujian sehingga setiap skenario dapat dijalankan secara berulang dan hasilnya dapat diamati melalui Cypress Runner.

### 2.2 Tujuan Pengujian

Beberapa tujuan yang ingin dicapai melalui proyek ini adalah:

**1. Memastikan Fungsionalitas Aplikasi**

Memastikan fitur autentikasi dan pengelolaan data karyawan pada OrangeHRM dapat berjalan sesuai dengan fungsi yang diharapkan.

**2. Mengidentifikasi Kesalahan Sistem**

Menemukan kemungkinan kesalahan, kegagalan fungsi, maupun ketidaksesuaian antara hasil aktual dan hasil yang diharapkan.

**3. Menerapkan Automation Testing**

Mempelajari bagaimana pengujian otomatis dapat digunakan untuk menjalankan skenario pengujian tanpa harus melakukan seluruh interaksi secara manual.

**4. Menguji Proses CRUD**

Memastikan operasi Create, Read, Update, dan Delete pada modul PIM dapat dijalankan sesuai dengan skenario yang telah ditentukan.

**5. Melakukan Verifikasi Hasil Pengujian**

Menggunakan assertion untuk memastikan bahwa setiap tindakan menghasilkan kondisi sesuai dengan ekspektasi.

**6. Memahami Proses Software Quality Assurance**

Mempelajari tahapan penyusunan test case, implementasi pengujian, pelaksanaan pengujian, identifikasi kendala, hingga evaluasi hasil.

### 2.3 Manfaat Pengujian Otomatis

Penerapan Automation Testing memberikan beberapa manfaat, antara lain:

- **Efisiensi waktu:** Pengujian dapat dijalankan kembali tanpa mengulangi seluruh proses secara manual.
- **Konsistensi:** Setiap pengujian menggunakan langkah dan kondisi yang telah ditentukan.
- **Reproducibility:** Skenario yang sama dapat dijalankan berulang kali untuk membandingkan hasil.
- **Deteksi kesalahan:** Membantu menemukan elemen yang tidak tersedia, data yang tidak sesuai, dan kegagalan proses.
- **Dokumentasi:** Hasil pengujian dapat diamati melalui Cypress Runner dan didokumentasikan menggunakan screenshot.

---

## 3. Objek dan Ruang Lingkup Pengujian

### 3.1 Objek Pengujian

Aplikasi yang digunakan sebagai objek pengujian adalah OrangeHRM Open Source Demo.

| Keterangan | Informasi |
|---|---|
| Nama Aplikasi | OrangeHRM |
| Versi Aplikasi | OrangeHRM OS 5.9.1 (dicek dari footer halaman login pada 17 Desember 2026) |
| Jenis Aplikasi | Web-Based Human Resource Management System |
| Modul Pengujian | Personnel Information Management (PIM) |
| Pendekatan Pengujian | End-to-End Testing |
| Framework | Cypress |
| Bahasa Pemrograman | JavaScript |
| Browser | Microsoft Edge 159, untuk mode interaktif (Cypress Runner) dan mode *headless* pada hasil run 17 Desember 2026 |
| Lingkungan Pengujian | OrangeHRM Open Source Demo |

**URL aplikasi:**

https://opensource-demo.orangehrmlive.com/

### 3.2 Ruang Lingkup Pengujian

Pengujian difokuskan pada lima fungsi utama.

| No. | Skenario | Fungsi yang Diuji |
|---|---|---|
| 1 | Login | Autentikasi pengguna |
| 2 | Create | Penambahan data karyawan |
| 3 | Read | Pencarian dan pembacaan data |
| 4 | Update | Perubahan informasi karyawan |
| 5 | Delete | Penghapusan data karyawan |

### 3.3 Batasan Pengujian

Untuk menjaga fokus proyek, terdapat beberapa batasan:

1. Pengujian hanya mencakup fungsi Login dan pengelolaan data karyawan pada modul PIM.
2. Pengujian dilakukan melalui antarmuka aplikasi menggunakan browser.
3. Pengujian menggunakan lingkungan OrangeHRM Open Source Demo.
4. Pengujian mencakup skenario positif (*positive testing*), yaitu data dan tindakan yang valid, serta skenario negatif dan kasus tepi (*negative testing*), yaitu input salah, data aneh, dan alur yang tidak biasa. Tes negatif yang gagal (merah) menandakan bug pada aplikasi, bukan kesalahan kode tes.
5. Pengujian tidak mencakup seluruh modul OrangeHRM.
6. Pengujian tidak melakukan pengukuran performa, load testing, maupun penetration testing.

Dengan demikian, hasil pengujian hanya menggambarkan kondisi fungsi-fungsi yang termasuk dalam ruang lingkup proyek.

---

## 4. Teknologi dan Tools yang Digunakan

Berikut merupakan teknologi dan perangkat yang digunakan selama pengerjaan proyek.

### 4.1 Cypress

Cypress merupakan framework pengujian otomatis yang digunakan untuk menguji aplikasi web.

Cypress menjadi komponen utama dalam proyek ini karena mampu menjalankan perintah pengujian melalui browser, berinteraksi dengan elemen halaman, serta melakukan verifikasi terhadap hasil tindakan.

Fungsi Cypress yang digunakan:

| Perintah | Kegunaan |
|---|---|
| `describe()` | Mengelompokkan test case |
| `it()` | Mendefinisikan satu skenario pengujian |
| `beforeEach()` | Menjalankan persiapan sebelum setiap test |
| `cy.visit()` | Membuka halaman aplikasi |
| `cy.get()` | Memilih elemen berdasarkan selector |
| `cy.contains()` | Mencari elemen berdasarkan teks |
| `cy.type()` | Mengisi kolom input |
| `cy.clear()` | Menghapus isi kolom input |
| `cy.click()` | Melakukan klik pada elemen |
| `cy.url()` | Memeriksa URL halaman |
| `cy.intercept()` | Memantau HTTP request dan response |
| `cy.wait()` | Menunggu proses tertentu |
| `should()` | Memverifikasi kondisi menggunakan assertion |
| `cy.log()` | Menampilkan informasi pada Cypress Runner |

### 4.2 JavaScript

JavaScript digunakan sebagai bahasa pemrograman untuk membuat seluruh skenario pengujian.

Pada proyek ini, JavaScript digunakan untuk:

- Mendefinisikan data pengujian.
- Mengatur alur test case.
- Mengelompokkan fungsi pengujian.
- Melakukan interaksi dengan elemen aplikasi.
- Melakukan verifikasi terhadap hasil pengujian.

### 4.3 Node.js

Node.js merupakan lingkungan runtime JavaScript yang digunakan untuk menjalankan kebutuhan proyek Cypress.

Node.js juga menjadi dasar agar perintah NPM dan Npx dapat digunakan melalui terminal.

**Versi yang didukung:** Node.js 22, 24, atau 26 ke atas. Angka ini diambil dari bagian `engines` di `node_modules/cypress/package.json` milik Cypress 16.2.1, yaitu `^22.0.0 || ^24.0.0 || >=26.0.0`. Artinya, versi 23 dan 25 tidak didukung. Tim memakai Node.js 24.

### 4.4 NPM (Node Package Manager)

NPM digunakan untuk mengelola package dan dependency proyek.

Dalam proyek ini, NPM digunakan untuk menginstal Cypress dan mengelola kebutuhan library yang tercantum pada `package.json`.

### 4.5 Visual Studio Code

Visual Studio Code digunakan sebagai editor kode untuk:

- Membuat file pengujian JavaScript.
- Mengubah dan memperbaiki skenario pengujian.
- Mengelola struktur direktori proyek.
- Melakukan pemeriksaan kode.
- Menjalankan perintah melalui terminal.

### 4.6 Microsoft Edge

Microsoft Edge digunakan sebagai browser untuk menjalankan aplikasi OrangeHRM.

Browser ini menjadi media interaksi yang digunakan Cypress ketika menjalankan skenario End-to-End Testing.

### 4.7 Cypress Runner

Cypress Runner merupakan antarmuka visual untuk menjalankan dan mengamati proses pengujian.

Melalui Cypress Runner, kita dapat melihat:

- Daftar file pengujian.
- Nama test case.
- Status PASS atau FAIL.
- Perintah Cypress yang dijalankan.
- Aktivitas browser.
- Assertion yang berhasil atau gagal.
- Aktivitas HTTP request dan response.
- Informasi kesalahan ketika pengujian gagal.

---

## 5. Arsitektur Pengujian

Proyek ini menggunakan pendekatan **End-to-End (E2E) Testing**.

End-to-End Testing merupakan metode pengujian yang memverifikasi alur penggunaan aplikasi dari awal hingga akhir melalui interaksi dengan sistem.

Dalam proyek ini, pengujian dilakukan dengan mengotomatisasi tindakan pengguna, seperti login, mengisi formulir, mencari data, memperbarui informasi, dan menghapus data karyawan.

### 5.1 Gambaran Arsitektur

Berikut gambaran alur arsitektur pengujian yang digunakan:

```text
+--------------------------------+
|         Test Engineer          |
|         Kelompok SQA           |
+---------------+----------------+
                |
                v
+--------------------------------+
|       Visual Studio Code       |
|                                |
|       JavaScript Test Files    |
+---------------+----------------+
                |
                v
+--------------------------------+
|            Cypress             |
|                                |
|       End-to-End Testing       |
|                                |
|  - Test Runner                 |
|  - Commands                    |
|  - Assertions                  |
|  - Test Execution              |
+---------------+----------------+
                |
                v
+--------------------------------+
|          Web Browser           |
|         Microsoft Edge         |
+---------------+----------------+
                |
                v
+--------------------------------+
|            OrangeHRM           |
|                                |
|       Web Application          |
|                                |
|  - Authentication              |
|  - Employee List               |
|  - Add Employee                |
|  - Edit Employee               |
|  - Delete Employee             |
+---------------+----------------+
                |
                v
+--------------------------------+
|          Backend / API         |
|                                |
|       HTTP Request             |
|       HTTP Response            |
|       Data Processing          |
+--------------------------------+
```

### 5.2 Penjelasan Komponen Arsitektur

**1. Test Engineer**

Test Engineer merupakan pihak yang menyusun skenario pengujian, membuat test case, menulis kode, menjalankan pengujian, dan mengevaluasi hasilnya.

Dalam proyek ini, peran tersebut dilakukan oleh anggota kelompok SQA.

**2. Visual Studio Code**

Visual Studio Code digunakan sebagai lingkungan pengembangan untuk menulis dan mengelola kode JavaScript yang berisi skenario pengujian.

**3. Cypress**

Cypress bertindak sebagai framework utama yang menjalankan seluruh instruksi pengujian.

Cypress membaca file pengujian, menjalankan perintah, melakukan interaksi dengan elemen browser, serta memverifikasi hasil menggunakan assertion.

**4. Web Browser**

Browser digunakan sebagai media untuk menampilkan aplikasi OrangeHRM.

Cypress menjalankan interaksi otomatis pada browser sehingga proses pengujian dapat diamati secara langsung.

**5. OrangeHRM**

OrangeHRM merupakan aplikasi yang menjadi objek pengujian.

Aplikasi menyediakan halaman dan fungsi yang menjadi target pengujian, seperti Login, Employee List, Add Employee, Edit Employee, dan Delete Employee.

**6. Backend / API**

Backend merupakan bagian aplikasi yang memproses permintaan dari antarmuka pengguna.

Ketika pengguna melakukan pencarian atau menyimpan data, aplikasi mengirimkan HTTP request ke backend. Backend kemudian memproses permintaan dan memberikan response.

Cypress dapat mengamati aktivitas jaringan tersebut sebagai informasi tambahan ketika proses pengujian berlangsung.

### 5.3 Alur Kerja Pengujian

Secara umum, proses pengujian berlangsung melalui tahapan berikut:

1. Test Engineer membuat skenario pengujian menggunakan JavaScript.
2. Cypress membaca file test yang telah dibuat.
3. Cypress membuka aplikasi OrangeHRM melalui browser.
4. Cypress menjalankan tindakan sesuai instruksi test case.
5. Aplikasi memproses tindakan pengguna melalui backend.
6. Cypress memverifikasi hasil aktual menggunakan assertion.
7. Cypress menampilkan hasil pengujian pada Cypress Runner.

Apabila seluruh kondisi yang diharapkan terpenuhi, test case memperoleh status PASS. Sebaliknya, apabila terdapat kondisi yang tidak terpenuhi, Cypress akan menampilkan informasi kegagalan.

---

## 6. Struktur Direktori Proyek

Berikut merupakan struktur direktori yang digunakan dalam proyek:

```text
sqa-orangehrm-cypress/
│
├── cypress/
│   │
│   ├── e2e/
│   │   │
│   │   ├── 1-getting-started/
│   │   │
│   │   ├── 2-advanced-examples/
│   │   │
│   │   ├── 3-orangehrm-login.cy.js
│   │   │
│   │   ├── 4-orangehrm-create.cy.js
│   │   │
│   │   ├── 5-orangehrm-read.cy.js
│   │   │
│   │   ├── 6-orangehrm-update.cy.js
│   │   │
│   │   ├── 7-orangehrm-delete.cy.js
│   │   │
│   │   ├── 8-orangehrm-login-negative.cy.js
│   │   ├── 9-orangehrm-create-negative.cy.js
│   │   ├── 10-orangehrm-read-negative.cy.js
│   │   ├── 11-orangehrm-update-negative.cy.js
│   │   └── 12-orangehrm-delete-negative.cy.js
│   │
│   └── support/
│       ├── commands.js
│       ├── e2e.js
│       └── utils.js
│
├── docs/
│   │
│   ├── laporan-hasil-pengujian.md
│   │
│   └── screenshots/
│       │
│       ├── 01-login.png
│       ├── 02-create-employee.png
│       ├── 03-read-employee.png
│       ├── 04-update-employee.png
│       ├── 05-delete-employee.png
│       ├── 06-bug01-login-n08.png
│       ├── 07-bug02-update-n06.png
│       ├── 08-bug03-update-n04.png
│       ├── 09-bug04-create-n05.png
│       ├── 10-bug05-read-n02.png
│       └── 11-read-n04-input-tidak-valid.png
│   
├── cypress.config.js
├── package.json
├── package-lock.json
├── .gitignore
│
└── README.md
```

### 6.1 Penjelasan Direktori

| File / Direktori | Fungsi |
|---|---|
| `cypress/` | Direktori utama kebutuhan Cypress |
| `cypress/e2e/` | Menyimpan file End-to-End Testing |
| `1-getting-started/` | Contoh pengujian bawaan Cypress |
| `2-advanced-examples/` | Contoh pengujian lanjutan bawaan Cypress |
| `3-orangehrm-login.cy.js` | Pengujian autentikasi |
| `4-orangehrm-create.cy.js` | Pengujian penambahan karyawan |
| `5-orangehrm-read.cy.js` | Pengujian pencarian karyawan |
| `6-orangehrm-update.cy.js` | Pengujian perubahan informasi karyawan |
| `7-orangehrm-delete.cy.js` | Pengujian penghapusan karyawan |
| `8-` s.d. `12-orangehrm-*-negative.cy.js` | Pengujian negatif & kasus tepi (input salah, data aneh, alur tidak biasa) untuk Login dan CRUD |
| `support/commands.js` | Custom command: `cy.login()`, membuat/menghapus data karyawan lewat API, mencari pesan error field |
| `support/utils.js` | Fungsi bantu, mis. pembuat Employee ID unik |
| `docs/laporan-hasil-pengujian.md` | Workflow pengujian, status setiap test case, temuan bug beserta Severity dan Priority |
| `docs/screenshots/` | Menyimpan bukti visual pengujian |
| `cypress.config.js` | Konfigurasi Cypress |
| `package.json` | Informasi proyek dan dependency |
| `package-lock.json` | Mengunci versi dependency hasil instalasi |
| `.gitignore` | Mengatur file yang tidak perlu dimasukkan ke Git |
| `README.md` | Dokumentasi utama proyek |

Folder `node_modules/` akan terbentuk setelah proses instalasi dependency. Folder tersebut tidak perlu dimasukkan ke repository GitHub karena dapat dibuat kembali melalui `npm install`.

Folder `cypress/screenshots/` dan `cypress/videos/` dibuat oleh Cypress saat tes dijalankan, dan juga tidak dimasukkan ke GitHub (diatur di `.gitignore`). Karena itu, bukti yang perlu dibagikan disalin ke `docs/screenshots/` (lihat [bagian 9.6](#96-daftar-bukti-foto-pengujian)).

---

## 7. Persiapan dan Instalasi Lingkungan Pengujian

Sebelum menjalankan proyek, diperlukan beberapa perangkat lunak yang harus disiapkan terlebih dahulu.

### 7.1 Instalasi Node.js

Node.js dapat diunduh melalui situs resmi:

https://nodejs.org/

Setelah instalasi selesai, buka terminal dan jalankan:

```bash
node -v
npm -v
```

Jika instalasi berhasil, terminal akan menampilkan versi Node.js dan NPM.

Pastikan versi Node.js yang tampil diawali `v22`, `v24`, atau `v26` ke atas. Versi 23 dan 25 tidak didukung Cypress 16.2.1 (lihat [bagian 4.3](#43-nodejs)).

### 7.2 Instalasi Visual Studio Code

Visual Studio Code dapat diunduh melalui:

https://code.visualstudio.com/

Aplikasi ini digunakan untuk mengelola kode JavaScript dan seluruh file proyek.

### 7.3 Clone Repository

Untuk mendapatkan salinan repository, jalankan perintah:

```bash
git clone https://github.com/illhammf/sqa-orangehrm-cypress.git
```

Masuk ke direktori proyek:

```bash
cd sqa-orangehrm-cypress
```

Sudah pernah clone sebelumnya? Tidak perlu clone ulang. Ikuti [Update ke versi terbaru](#update-ke-versi-terbaru) untuk mengambil perubahan terbaru.

### 7.4 Instalasi Dependency

Setelah berada di direktori proyek, jalankan:

```bash
npm install
```

Perintah ini akan membaca `package.json` dan menginstal dependency yang dibutuhkan.

### 7.5 Memeriksa Instalasi Cypress

Untuk memastikan Cypress berhasil terinstal, jalankan:

```bash
npx cypress version
```

Jika berhasil, informasi versi Cypress akan ditampilkan.

### 7.6 Membuka Cypress Runner

Jalankan perintah:

```bash
npx cypress open
```

Kemudian ikuti tahapan berikut:

1. Pilih **E2E Testing**.
2. Pilih browser yang tersedia, misalnya Microsoft Edge.
3. Klik **Start E2E Testing**.
4. Tunggu hingga Cypress Runner terbuka.
5. Pilih file pengujian yang ingin dijalankan.

Cypress kemudian akan membuka browser dan menjalankan skenario pengujian sesuai file yang dipilih.

### 7.7 Menjalankan Seluruh Pengujian

Untuk menjalankan seluruh tes OrangeHRM melalui terminal, gunakan perintah yang sudah disiapkan di `package.json`:

```bash
npm test               # semua tes OrangeHRM (positif + negatif, file 3–12)
npm run test:positif   # hanya tes positif (file 3–7)
npm run test:negatif   # hanya tes negatif (file 8–12)
```

Untuk menjalankan satu file pengujian tertentu:

```bash
npx cypress run --spec "cypress/e2e/3-orangehrm-login.cy.js"
```

Nama file dapat diganti sesuai skenario yang ingin dijalankan. Untuk menjalankannya di Microsoft Edge, tambahkan `--browser edge`, dan jalankan satu file per perintah (lihat [bagian 12](#12-kendala-dan-penyelesaian)):

```bash
npx cypress run --browser edge --spec "cypress/e2e/3-orangehrm-login.cy.js"
```

> **Catatan:** `npx cypress run` tanpa `--spec` akan menjalankan seluruh file spec yang terdeteksi berdasarkan konfigurasi Cypress, termasuk contoh bawaan Cypress di folder `1-getting-started/` dan `2-advanced-examples/`. Karena itu, untuk menjalankan semua tes kelompok gunakan `npm test`.

---

## 8. Implementasi Skenario Pengujian

Bagian ini menjelaskan seluruh skenario pengujian yang telah dikembangkan.

Setiap skenario memiliki tujuan, test case, tahapan pelaksanaan, serta hasil yang diharapkan.

### 8.1 Login Testing

**File:** `3-orangehrm-login.cy.js`

**Tujuan:**

Memastikan pengguna dapat melakukan autentikasi menggunakan username dan password yang valid.

**Test Case:**

`TC-LOGIN-001 - Berhasil login ke OrangeHRM`

**Tahapan Pengujian:**

1. Membuka halaman login OrangeHRM.
2. Memastikan kolom username tersedia.
3. Mengisi username.
4. Mengisi password.
5. Menekan tombol Login.
6. Memastikan pengguna berhasil diarahkan ke halaman Dashboard.

**Implementasi Utama:**

```javascript
cy.visit('/web/index.php/auth/login');

cy.get('input[name="username"]')
  .type('Admin');

cy.get('input[name="password"]')
  .type('PASSWORD');

cy.get('button[type="submit"]')
  .click();

cy.url()
  .should('include', '/dashboard/index');
```

**Penjelasan Kode:**

- `cy.visit()` membuka halaman login.
- `cy.get()` memilih kolom username dan password.
- `cy.type()` mengisi informasi login.
- `cy.click()` menekan tombol Login.
- `cy.url()` memeriksa alamat halaman setelah autentikasi.
- `should()` memastikan URL mengandung alamat Dashboard.

**Hasil yang Diharapkan:**

Pengguna berhasil masuk ke halaman Dashboard OrangeHRM.

### 8.2 Create Employee Testing

**File:** `4-orangehrm-create.cy.js`

**Tujuan:**

Memastikan sistem dapat menambahkan dan menyimpan informasi karyawan baru.

**Test Case:**

`TC-CREATE-001 - Berhasil menambahkan karyawan baru`

**Data Pengujian:**

| Field | Nilai |
|---|---|
| First Name | SQA |
| Middle Name | Automation |
| Last Name | Kelompok1 |
| Employee ID | Dibuat unik setiap kali tes berjalan dengan `employeeIdUnik()` (maksimal 10 karakter) |

**Tahapan Pengujian:**

1. Login ke OrangeHRM.
2. Membuka halaman Add Employee pada modul PIM.
3. Mengisi First Name.
4. Mengisi Middle Name.
5. Mengisi Last Name.
6. Mengisi Employee ID.
7. Menekan tombol Save.
8. Memastikan halaman Personal Details berhasil dibuka.
9. Memverifikasi informasi karyawan yang telah disimpan.
10. Setelah tes selesai, menghapus karyawan yang baru dibuat (`after()`).

**Implementasi Utama:**

```javascript
import { employeeIdUnik } from '../support/utils';

// Employee ID unik, maksimal 10 karakter
const employeeId = employeeIdUnik();

// Menghapus karyawan yang dibuat tes ini, supaya situs demo tetap bersih
after(() => {
  cy.login();
  cy.hapusKaryawanByEmployeeId([employeeId]);
});

// Di dalam TC-CREATE-001
cy.get('input[name="firstName"]')
  .should('be.visible')
  .clear()
  .type(employee.firstName);

cy.get('input[name="middleName"]')
  .clear()
  .type(employee.middleName);

cy.get('input[name="lastName"]')
  .clear()
  .type(employee.lastName);

cy.contains('label', /^Employee Id$/)
  .closest('.oxd-input-group')
  .find('input')
  .should('be.visible')
  .clear()
  .type(employeeId);

cy.get('button[type="submit"]')
  .should('be.enabled')
  .click();

cy.location('pathname')
  .should('include', '/pim/viewPersonalDetails/');
```

**Penjelasan Kode:**

- `employeeIdUnik()` membuat Employee ID baru setiap kali tes dijalankan, sehingga tidak bentrok dengan ID yang sudah ada di situs demo.
- Data karyawan lainnya disimpan dalam objek JavaScript `employee`.
- `cy.get()` digunakan untuk memilih input berdasarkan atribut HTML.
- `cy.contains()` dengan pola `/^Employee Id$/` menemukan label yang teksnya persis "Employee Id".
- `closest()` mencari elemen induk berupa input group.
- `find()` mencari kolom input di dalam kelompok tersebut.
- `clear()` menghapus nilai sebelumnya.
- `type()` memasukkan Employee ID.
- `should('be.enabled')` memastikan tombol Save bisa ditekan, lalu `click()` menekannya.
- `cy.location('pathname')` memverifikasi bahwa aplikasi berpindah ke halaman Personal Details.
- `after()` berjalan sekali setelah semua tes di file ini selesai. Blok ini menghapus karyawan yang dibuat tes lewat `cy.hapusKaryawanByEmployeeId()`, tanpa menyentuh karyawan lain di situs demo.

**Hasil yang Diharapkan:**

Data karyawan berhasil ditambahkan dan informasi karyawan dapat ditampilkan pada halaman Personal Details. Setelah tes selesai, karyawan tersebut dihapus kembali.

### 8.3 Read Employee Testing

**File:** `5-orangehrm-read.cy.js`

**Tujuan:**

Memastikan sistem dapat mencari dan menampilkan data karyawan berdasarkan Employee ID.

**Test Case:**

`TC-READ-001 - Berhasil mencari data karyawan berdasarkan Employee ID`

**Tahapan Pengujian:**

1. Login ke OrangeHRM.
2. Menyiapkan karyawan uji lewat API, dengan Employee ID dari `employeeIdUnik()`.
3. Membuka halaman Employee List.
4. Memastikan halaman Employee Information tersedia.
5. Mengisi Employee ID pada kolom pencarian.
6. Menekan tombol Search.
7. Memastikan data karyawan ditemukan.
8. Memverifikasi First Name, Middle Name, dan Last Name pada baris tabel yang sama.
9. Setelah tes selesai, menghapus karyawan uji (`after()`).

**Implementasi Utama:**

```javascript
const employee = {
  employeeId: employeeIdUnik(),
  firstName: 'SQA',
  middleName: 'Automation',
  lastName: 'Kelompok1',
};

// Di dalam beforeEach, setelah login: menyiapkan data karyawan yang akan dicari
cy.buatKaryawanApi(employee);

after(() => {
  // Menghapus data tes setelah selesai
  cy.login();
  cy.hapusKaryawanByEmployeeId([employee.employeeId]);
});

// Di dalam TC-READ-001
cy.visit('/web/index.php/pim/viewEmployeeList');

cy.contains('label', /^Employee Id$/)
  .closest('.oxd-input-group')
  .find('input')
  .should('be.visible')
  .clear()
  .type(employee.employeeId);

cy.contains('button', 'Search')
  .click();

cy.contains('.oxd-table-cell', employee.employeeId, {
  timeout: 15000
})
  .should('be.visible');
```

**Penjelasan Kode:**

- `cy.buatKaryawanApi()` membuat karyawan uji lewat API sebelum tes, sehingga data yang dicari pasti ada.
- `cy.visit()` membuka halaman Employee List.
- `cy.contains()` mencari label Employee Id secara spesifik.
- `closest()` dan `find()` digunakan untuk menemukan input yang benar.
- `clear()` mengosongkan input pencarian.
- `type()` memasukkan Employee ID yang ingin dicari.
- `cy.contains('button', 'Search')` mencari tombol berdasarkan teksnya, lalu `click()` menjalankan pencarian.
- `{ timeout: 15000 }` memberi waktu hingga 15 detik, karena hasil pencarian bisa lambat muncul saat koneksi lambat.
- `should('be.visible')` memastikan hasil pencarian benar-benar terlihat.
- `after()` menghapus karyawan uji setelah tes selesai.

Setelah data ditemukan, pengujian dilanjutkan dengan memverifikasi nama karyawan pada baris tabel yang sama.

**Hasil yang Diharapkan:**

Sistem berhasil menampilkan data karyawan sesuai dengan Employee ID yang dimasukkan.

**Catatan Penting:**

Pengujian READ tidak bergantung pada pengujian CREATE maupun pada data yang sudah ada di situs demo. Sebelum tes berjalan, `beforeEach()` membuat karyawan baru lewat API dengan Employee ID dari `employeeIdUnik()`. Setelah tes selesai, `after()` menghapusnya kembali. Karena itu, Employee ID tidak perlu disesuaikan secara manual.

Cara ini dipakai karena situs demo rutin di-reset dan dipakai bersama banyak orang. Employee ID yang ditulis tetap di dalam kode bisa hilang kapan saja dan membuat tes gagal, padahal fitur pencariannya berjalan normal (lihat bagian 12).

API hanya dipakai untuk menyiapkan dan membersihkan data. Fitur pencarian yang diuji tetap dijalankan lewat antarmuka (UI).

### 8.4 Update Employee Testing

**File:** `6-orangehrm-update.cy.js`

**Tujuan:**

Memastikan sistem dapat memperbarui informasi karyawan dan menyimpan perubahan tersebut.

**Test Case:**

`TC-UPDATE-001 - Berhasil memperbarui data karyawan`

**Contoh Perubahan Data:**

| Field | Data Awal | Data Baru |
|---|---|---|
| Middle Name | Automation | AutomationUpdated |

**Tahapan Pengujian:**

1. Login ke OrangeHRM.
2. Menyiapkan karyawan uji lewat API, dengan Middle Name awal `Automation` dan Employee ID dari `employeeIdUnik()`.
3. Membuka halaman Employee List.
4. Mencari karyawan berdasarkan Employee ID.
5. Memastikan karyawan ditemukan, lalu menekan tombol pertama pada barisnya untuk membuka halaman edit.
6. Memastikan halaman Personal Details terbuka.
7. Mengubah informasi Middle Name.
8. Menekan tombol Save.
9. Memastikan nilai terbaru tampil pada halaman Personal Details.
10. Memuat ulang halaman (`cy.reload()`) dan memastikan nilai terbaru tetap ada, sebagai bukti data benar-benar tersimpan di server.
11. Setelah tes selesai, menghapus karyawan uji (`after()`).

**Implementasi Utama:**

```javascript
// Membuka halaman Employee List
cy.visit('/web/index.php/pim/viewEmployeeList');

// Mencari karyawan berdasarkan Employee ID
cy.contains('label', 'Employee Id')
  .closest('.oxd-input-group')
  .find('input')
  .clear()
  .type(employee.employeeId);

cy.contains('button', 'Search').click();

// Memastikan karyawan ditemukan
cy.contains('.oxd-table-cell', employee.employeeId)
  .should('be.visible');

// Membuka halaman Edit Employee
cy.contains('.oxd-table-row', employee.employeeId)
  .within(() => {
    cy.get('button').first().click();
  });

// Memastikan halaman Personal Details tampil
cy.url().should('include', '/pim/viewPersonalDetails/');

// Mengubah nama tengah
cy.get('input[name="middleName"]')
  .clear()
  .type(employee.newMiddleName);

// Menyimpan perubahan
cy.contains('button', 'Save')
  .first()
  .click();

// Memastikan perubahan berhasil tersimpan
cy.get('input[name="middleName"]')
  .should('have.value', employee.newMiddleName);

// Refresh halaman untuk memastikan data tersimpan
cy.reload();

// Tunggu data karyawan termuat dan loader form hilang
cy.tungguFormSiap();

// Verifikasi data setelah halaman dimuat ulang
cy.get('input[name="middleName"]')
  .should('have.value', employee.newMiddleName);
```

**Penjelasan Kode:**

- `cy.contains('.oxd-table-row', ...)` dan `within()` membatasi pencarian tombol hanya di baris karyawan yang dicari. `cy.get('button').first()` adalah tombol pertama pada baris itu, yang membuka halaman edit.
- `clear()` menghapus nilai sebelumnya.
- `type()` memasukkan informasi baru.
- `cy.contains('button', 'Save').first()` menekan tombol Save pertama, yaitu milik bagian Personal Details, karena halaman ini punya lebih dari satu tombol Save.
- `should('have.value')` memastikan nilai yang ditampilkan sudah sesuai dengan informasi terbaru.
- `cy.reload()` memuat ulang halaman. Kalau nilai baru masih ada setelah reload, berarti data benar-benar tersimpan di server, bukan hanya tampil di layar.
- `cy.tungguFormSiap()` adalah custom command di `cypress/support/commands.js`. Command ini menunggu data form terisi, lalu menunggu overlay loader `.oxd-form-loader` hilang (maksimal 60 detik). Tanpa langkah ini, pengecekan bisa berjalan saat form masih tertutup loader ketika koneksi lambat.

**Hasil yang Diharapkan:**

Informasi karyawan berhasil diperbarui, dan nilai terbaru tetap tampil pada halaman Personal Details setelah halaman dimuat ulang.

**Catatan Penting:**

Seperti pada pengujian READ, tes ini membuat karyawan ujinya sendiri lewat API di `beforeEach()` dan menghapusnya di `after()`. Employee ID tidak perlu disesuaikan secara manual, dan tes tidak mengubah data karyawan lain di situs demo.

Nilai awal (`middleName`) dan nilai baru (`newMiddleName`) didefinisikan dalam objek `employee` yang sama, sehingga data yang dibuat dan data yang diverifikasi selalu konsisten.

### 8.5 Delete Employee Testing

**File:** `7-orangehrm-delete.cy.js`

**Tujuan:**

Memastikan sistem dapat menghapus data karyawan setelah pengguna memberikan konfirmasi penghapusan.

**Test Case:**

`TC-DELETE-001 - Berhasil menghapus data karyawan`

**Tahapan Pengujian:**

1. Login ke OrangeHRM.
2. Membuat data karyawan khusus untuk pengujian DELETE.
3. Menghasilkan Employee ID unik menggunakan `employeeIdUnik()`.
4. Menyimpan data karyawan.
5. Membuka halaman Employee List.
6. Mencari karyawan berdasarkan Employee ID.
7. Memastikan data ditemukan.
8. Menekan tombol Delete.
9. Memastikan dialog konfirmasi muncul.
10. Menekan tombol Yes, Delete.
11. Memastikan data karyawan tidak lagi ditemukan.
12. Setelah tes selesai, `after()` menghapus karyawan uji kalau masih tersisa, misalnya karena tes gagal sebelum langkah hapus.

**Implementasi Utama:**

```javascript
// Employee ID unik setiap pengujian, maksimal 10 karakter
const employeeId = employeeIdUnik();

// Jaring pengaman: menghapus karyawan uji kalau tes gagal sebelum langkah hapus
after(() => {
  cy.login();
  cy.hapusKaryawanByEmployeeId([employeeId]);
});

// Di dalam TC-DELETE-001, setelah karyawan dibuat dan ditemukan
cy.contains('.oxd-table-row', employeeId)
  .within(() => {

    // Klik tombol Delete pada baris karyawan
    cy.get('button')
      .last()
      .click();

  });

cy.contains('Are you Sure?', {
  timeout: 10000
}).should('be.visible');

cy.contains('button', 'Yes, Delete')
  .should('be.visible')
  .and('be.enabled')
  .click();

cy.contains('.oxd-table-cell', employeeId, {
  timeout: 15000
}).should('not.exist');
```

**Penjelasan Kode:**

- `cy.contains()` mencari baris karyawan berdasarkan Employee ID.
- `within()` membatasi pencarian elemen hanya di dalam baris tersebut.
- `get('button').last()` memilih tombol aksi terakhir pada baris karyawan, yaitu tombol Delete pada struktur tabel yang digunakan.
- `cy.contains('Are you Sure?')` memastikan dialog konfirmasi tampil.
- `cy.contains('button', 'Yes, Delete')` mencari tombol konfirmasi.
- `click()` menjalankan penghapusan.
- `should('not.exist')` memastikan Employee ID sudah tidak ditemukan pada tabel.
- `after()` berjalan setelah tes selesai. Kalau tes berhasil, karyawannya sudah terhapus lewat UI dan perintah ini tidak menghapus apa pun. Kalau tes gagal di tengah jalan, perintah ini mencegah karyawan uji tertinggal di situs demo.

**Hasil yang Diharapkan:**

Data karyawan berhasil dihapus dan Employee ID tidak lagi ditemukan pada Employee List.

**Catatan Penting:**

Pengujian DELETE membuat data karyawan sendiri lewat form Add Employee sebelum melakukan penghapusan, dengan Employee ID dari `employeeIdUnik()`.

Pendekatan ini digunakan agar pengujian tidak bergantung pada data dari proses CREATE sebelumnya.

Penghapusan yang diuji tetap dilakukan lewat antarmuka (UI). API hanya dipakai di `after()` untuk membersihkan data kalau tes gagal.

Selain itu, verifikasi dilakukan berdasarkan kondisi akhir data, bukan hanya berdasarkan keberhasilan menekan tombol Delete.

---

## 9. Dokumentasi Screenshot Pengujian

Bagian ini berisi bukti visual dari proses pengujian yang telah dilakukan menggunakan Cypress.

Screenshot digunakan untuk mendokumentasikan aktivitas pengujian, tampilan aplikasi, serta hasil yang ditampilkan oleh Cypress Runner.

Seluruh screenshot disimpan pada direktori:

```text
docs/screenshots/
```

Pastikan nama file screenshot sesuai dengan pemanggilan gambar di bawah ini.

Daftar lengkap semua bukti foto ada di [bagian 9.6](#96-daftar-bukti-foto-pengujian), dan daftar rekaman video ada di [bagian 9.7](#97-rekaman-video-pengujian).

### 9.1 Login Testing

**Bukti Pengujian Login**

![Login Testing](docs/screenshots/01-login.png)

Keterangan:

Screenshot ini menunjukkan proses pengujian autentikasi pengguna, mulai dari pengisian username dan password hingga keberhasilan masuk ke halaman Dashboard.

### 9.2 Create Employee Testing

**Bukti Pengujian Create Employee**

![Create Employee Testing](docs/screenshots/02-create-employee.png)

Keterangan:

Screenshot ini menunjukkan proses penambahan data karyawan baru melalui halaman Add Employee dan hasil penyimpanan informasi karyawan pada OrangeHRM.

### 9.3 Read Employee Testing

**Bukti Pengujian Read Employee**

![Read Employee Testing](docs/screenshots/03-read-employee.png)

Keterangan:

Screenshot ini menunjukkan proses pencarian data karyawan berdasarkan Employee ID serta hasil informasi yang ditemukan pada halaman Employee List.

### 9.4 Update Employee Testing

**Bukti Pengujian Update Employee**

![Update Employee Testing](docs/screenshots/04-update-employee.png)

Keterangan:

Screenshot ini menunjukkan proses perubahan informasi karyawan dan verifikasi bahwa data terbaru berhasil disimpan.

### 9.5 Delete Employee Testing

**Bukti Pengujian Delete Employee**

![Delete Employee Testing](docs/screenshots/05-delete-employee.png)

Keterangan:

Screenshot ini menunjukkan proses konfirmasi penghapusan data karyawan dan hasil ketika data berhasil dihapus dari Employee List.

### 9.6 Daftar Bukti Foto Pengujian

Tabel berikut merangkum semua bukti foto pengujian beserta alamat filenya. Klik alamat file untuk membuka gambarnya.

**Tabel Bukti Foto Pengujian**

| No | Test Case | Yang Dibuktikan | Hasil | Alamat File |
|---|---|---|---|---|
| 1 | TC-LOGIN-001 | Login dengan akun Admin yang valid berhasil masuk ke Dashboard | PASS | [docs/screenshots/01-login.png](docs/screenshots/01-login.png) |
| 2 | TC-CREATE-001 | Karyawan baru tersimpan dengan nama dan Employee ID yang benar | PASS | [docs/screenshots/02-create-employee.png](docs/screenshots/02-create-employee.png) |
| 3 | TC-READ-001 | Karyawan ditemukan lewat pencarian Employee ID | PASS | [docs/screenshots/03-read-employee.png](docs/screenshots/03-read-employee.png) |
| 4 | TC-UPDATE-001 | Middle Name berubah menjadi `AutomationUpdated` dan tersimpan | PASS | [docs/screenshots/04-update-employee.png](docs/screenshots/04-update-employee.png) |
| 5 | TC-DELETE-001 | Setelah dihapus, Employee ID karyawan tidak ditemukan lagi (`No Records Found`) | PASS | [docs/screenshots/05-delete-employee.png](docs/screenshots/05-delete-employee.png) |
| 6 | TC-READ-N04 | Employee ID tidak valid (`' OR '1'='1`) menampilkan `No Records Found` dan pesan `Invalid Parameter` | PASS | [docs/screenshots/11-read-n04-input-tidak-valid.png](docs/screenshots/11-read-n04-input-tidak-valid.png) |
| 7 | TC-LOGIN-N08 | **BUG-01:** setelah 5x password salah, login ke-6 dengan password benar langsung masuk ke Dashboard | FAIL | [docs/screenshots/06-bug01-login-n08.png](docs/screenshots/06-bug01-login-n08.png) |
| 8 | TC-UPDATE-N06 | **BUG-02:** Employee ID diganti menjadi ID milik karyawan lain dan tersimpan (`Successfully Updated`), lalu API menemukan 2 karyawan dengan ID yang sama | FAIL | [docs/screenshots/07-bug02-update-n06.png](docs/screenshots/07-bug02-update-n06.png) |
| 9 | TC-UPDATE-N04 | **BUG-03:** tanggal lahir di masa depan (`2099-15-01`, format OrangeHRM tahun-tanggal-bulan) tetap tersimpan | FAIL | [docs/screenshots/08-bug03-update-n04.png](docs/screenshots/08-bug03-update-n04.png) |
| 10 | TC-CREATE-N05 | **BUG-04:** karyawan bernama `12345` `@#$%^&*` tetap tersimpan | FAIL | [docs/screenshots/09-bug04-create-n05.png](docs/screenshots/09-bug04-create-n05.png) |
| 11 | TC-READ-N02 | **BUG-05:** Employee ID dengan spasi di depan dan belakang ditolak server (`422`), sehingga karyawannya tidak ditemukan | FAIL | [docs/screenshots/10-bug05-read-n02.png](docs/screenshots/10-bug05-read-n02.png) |

- Foto 1–5 diambil dari Cypress Runner pada run 10 November 2026. Foto 6–11 berasal dari run 17 Desember 2026 di Microsoft Edge 159.
- Foto 7–11 adalah screenshot yang dibuat Cypress secara otomatis saat tes gagal. Foto 6 dibuat oleh tes itu sendiri dengan `cy.screenshot()`.
- Foto 6–11 disalin dari folder `cypress/screenshots/`, karena folder itu tidak ikut ke GitHub.
- Penjelasan setiap bug ada di [laporan bagian 5](docs/laporan-hasil-pengujian.md#5-daftar-bug-yang-ditemukan).

### 9.7 Rekaman Video Pengujian

Video dibuat oleh Cypress saat tes dijalankan dengan `--config video=true`, lalu disimpan di folder `cypress/videos/`. Folder itu tidak ikut ke GitHub karena ukuran videonya besar. Tautan video akan ditambahkan di kolom terakhir setelah videonya diunggah.

**Tabel Rekaman Video Pengujian**

| No | File Video di `cypress/videos/` | Area | Durasi | Lengkap? | Tautan Video |
|---|---|---|---|---|---|
| 1 | `3-orangehrm-login.cy.js.mp4` | Login (positif) | 0:17 | Ya | Menyusul |
| 2 | `4-orangehrm-create.cy.js.mp4` | Create (positif) | 0:41 | Ya | Menyusul |
| 3 | `5-orangehrm-read.cy.js.mp4` | Read (positif) | 0:23 | Ya | Menyusul |
| 4 | `6-orangehrm-update.cy.js.mp4` | Update (positif) | 0:42 | Ya | Menyusul |
| 5 | `7-orangehrm-delete.cy.js.mp4` | Delete (positif) | 1:14 | Ya | Menyusul |
| 6 | `8-orangehrm-login-negative.cy.js.mp4` | Login (negatif) | 1:18 | Ya | Menyusul |
| 7 | `9-orangehrm-create-negative.cy.js.mp4` | Create (negatif) | 2:30 | Ya | Menyusul |
| 8 | `10-orangehrm-read-negative.cy.js.mp4` | Read (negatif) | 0:43 | Ya | Menyusul |
| 9 | `11-orangehrm-update-negative.cy.js.mp4` | Update (negatif) | 1:06 | Ya | Menyusul |
| 10 | `12-orangehrm-delete-negative.cy.js.mp4` | Delete (negatif) | 0:28 | **Belum.** Isi TC-DELETE-N01 tidak terekam, jadi perlu direkam ulang | Menyusul |

- Semua video direkam pada 17 Desember 2026 dengan Microsoft Edge 159 (*headless*). Waktu rekam, cara memeriksa isi video, dan kendala perekamannya ada di [laporan bagian 7.3](docs/laporan-hasil-pengujian.md#73-rekaman-video-dan-run-tambahan-17-desember-2026-malam).
- Video nomor 9 direkam sebelum `cy.tungguFormSiap()` ditambahkan, jadi di akhir TC-UPDATE-N04 masih terlihat spinner. Bukti tanggal `2099-15-01` ada di foto nomor 9 pada [bagian 9.6](#96-daftar-bukti-foto-pengujian).

---

## 10. Hasil dan Evaluasi Pengujian

Hasil pengujian digunakan untuk mengetahui apakah setiap fungsi aplikasi telah berjalan sesuai dengan skenario yang telah ditentukan.

### 10.1 Rekapitulasi Test Case

**Tanggal run:** 17 Desember 2026, dengan Cypress 16.2.1, browser Microsoft Edge 159 (*headless*, dengan rekaman video), dan OrangeHRM OS 5.9.1. Setiap file dijalankan sebagai proses terpisah, karena Cypress crash saat berpindah file di Edge (lihat bagian 7.2 laporan).

Rincian setiap test case ada di [docs/laporan-hasil-pengujian.md](docs/laporan-hasil-pengujian.md), yang menjadi sumber utama status pengujian.

| Area | Tes Positif | Tes Negatif | Total | PASS | FAIL |
|---|---|---|---|---|---|
| Login | 1 | 8 | 9 | 8 | 1 |
| Create | 1 | 8 | 9 | 8 | 1 |
| Read | 1 | 4 | 5 | 4 | 1 |
| Update | 1 | 6 | 7 | 5 | 2 |
| Delete | 1 | 2 | 3 | 3 | 0 |
| **Total** | **5** | **28** | **33** | **28** | **5** |

Kelima tes positif (TC-LOGIN-001, TC-CREATE-001, TC-READ-001, TC-UPDATE-001, dan TC-DELETE-001) berstatus PASS. Kelima tes yang FAIL semuanya tes negatif yang menemukan bug pada aplikasi:

| Test Case | Bug | Severity | Priority |
|---|---|---|---|
| TC-LOGIN-N08 | BUG-01: tidak ada pembatasan percobaan login | High | P1 |
| TC-UPDATE-N06 | BUG-02: Employee ID bisa ganda lewat halaman edit | High | P1 |
| TC-UPDATE-N04 | BUG-03: tanggal lahir di masa depan diterima | Medium | P2 |
| TC-CREATE-N05 | BUG-04: nama berisi angka/simbol saja diterima | Low | P3 |
| TC-READ-N02 | BUG-05: spasi di pencarian ID tidak dirapikan | Low | P3 |

Tes yang FAIL ini sengaja dibiarkan merah. Aplikasinya yang perlu diperbaiki, bukan tesnya. Karena itu `npm test` berakhir dengan exit code bukan 0 selama bug tersebut masih ada.

### 10.2 Interpretasi Status Pengujian

Cypress memberikan informasi status pengujian berdasarkan hasil assertion.

| Status | Keterangan |
|---|---|
| PASS | Seluruh kondisi yang diuji terpenuhi |
| FAIL | Terdapat kondisi yang tidak sesuai dengan ekspektasi |
| PENDING / SKIPPED | Pengujian tidak dijalankan atau dilewati |

Status PASS menunjukkan bahwa skenario yang diuji berhasil memenuhi kondisi yang telah didefinisikan.

Status FAIL menunjukkan bahwa terdapat kondisi yang perlu diperiksa lebih lanjut, seperti selector yang tidak sesuai, data yang tidak ditemukan, atau proses aplikasi yang belum selesai.

### 10.3 Analisis Setiap Skenario

**Login**

Memastikan proses autentikasi dapat berjalan menggunakan kredensial yang valid.

**Create**

Memastikan sistem mampu menerima informasi karyawan baru dan menyimpan data tersebut.

**Read**

Memastikan sistem dapat mencari dan menampilkan informasi karyawan berdasarkan Employee ID.

**Update**

Memastikan sistem dapat mengubah informasi karyawan serta menampilkan nilai terbaru setelah penyimpanan.

**Delete**

Memastikan sistem dapat menghapus data karyawan setelah pengguna memberikan konfirmasi.

### 10.4 Evaluasi Hasil

Berdasarkan hasil yang diperoleh melalui Cypress Runner, setiap skenario dievaluasi berdasarkan kondisi aktual dan hasil yang diharapkan.

Hasil evaluasi akhir harus mengikuti status pengujian yang benar-benar ditampilkan oleh Cypress Runner.

Dengan demikian, hasil pengujian tidak hanya didasarkan pada keberhasilan menjalankan perintah, tetapi juga pada keberhasilan seluruh proses verifikasi.

Rekap lengkap hasil eksekusi (positif dan negatif), daftar bug yang ditemukan, serta penjelasan Severity dan Priority tersedia di [docs/laporan-hasil-pengujian.md](docs/laporan-hasil-pengujian.md).

---

## 11. Konsep Software Quality Assurance yang Diterapkan

Dalam pengerjaan proyek ini, terdapat beberapa konsep Software Quality Assurance yang diterapkan.

### 11.1 End-to-End Testing

Pengujian dilakukan dengan menjalankan alur penggunaan aplikasi melalui browser dari proses awal hingga proses akhir.

### 11.2 Functional Testing

Pengujian berfokus pada kesesuaian fungsi aplikasi dengan kebutuhan yang telah ditentukan.

Contohnya adalah memastikan proses login, penambahan karyawan, pencarian data, perubahan informasi, dan penghapusan data dapat berjalan sesuai fungsinya.

### 11.3 Automation Testing

Pengujian dilakukan secara otomatis menggunakan Cypress sehingga langkah pengujian dapat dijalankan kembali secara konsisten.

### 11.4 Assertion Testing

Assertion digunakan untuk membandingkan kondisi aktual dengan kondisi yang diharapkan.

Contoh:

```javascript
cy.url().should('include', '/dashboard/index');
```

Perintah tersebut memastikan pengguna berhasil diarahkan ke halaman Dashboard.

Contoh lainnya:

```javascript
cy.get('input[name="middleName"]')
  .should('have.value', 'AutomationUpdated');
```

Perintah tersebut memastikan kolom Middle Name memiliki nilai yang sesuai dengan perubahan yang diharapkan.

### 11.5 Positive dan Negative Testing

**Positive testing** memakai data valid dan tindakan yang sesuai dengan alur penggunaan normal aplikasi. Tujuannya memastikan fungsi aplikasi berjalan ketika pengguna memasukkan informasi yang benar. Di proyek ini ada 5 tes positif, satu untuk setiap area (file 3–7).

**Negative testing** memakai input salah, data aneh, dan alur yang tidak biasa, misalnya kolom wajib dikosongkan, nama melebihi batas karakter, Employee ID ganda, tanggal lahir di masa depan, input XSS atau SQL Injection sederhana, dan akses halaman tanpa login. Tujuannya memastikan aplikasi menolak atau menangani kondisi tersebut dengan benar. Di proyek ini ada 28 tes negatif (file 8–12).

Setiap tes negatif ditulis berdasarkan perilaku yang **seharusnya**. Jadi kalau aplikasi menerima sesuatu yang seharusnya ditolak, tesnya FAIL (merah), dan kegagalan itu dicatat sebagai bug beserta Severity dan Priority-nya. Hasil run 17 Desember 2026 mengonfirmasi 5 bug dengan cara ini (lihat bagian 10.1).

### 11.6 Regression Testing

Skenario pengujian yang telah dibuat dapat dijalankan kembali ketika diperlukan untuk memeriksa apakah perubahan atau pengujian sebelumnya memengaruhi fungsi yang sudah diuji.

Namun, pelaksanaan regression testing yang lebih menyeluruh membutuhkan pengelolaan data dan kondisi pengujian yang konsisten.

---

## 12. Kendala dan Penyelesaian

Selama proses pengerjaan proyek, terdapat beberapa kendala teknis yang ditemukan.

Berikut beberapa kendala dan solusi yang diterapkan:

| Kendala | Penyelesaian |
|---|---|
| Cypress tidak menemukan elemen halaman | Memeriksa struktur HTML dan menyesuaikan selector |
| Terjadi timeout saat menunggu elemen | Memastikan halaman telah dimuat dan menggunakan timeout yang sesuai |
| Employee ID tidak ditemukan | Employee ID tidak lagi ditulis tetap di kode, karena situs demo rutin di-reset. Semua tes yang membuat karyawan memakai `employeeIdUnik()` dan menghapus karyawan ujinya di `after()`. Tes Read, Update, dan tes negatif CRUD (file 9–12) menyiapkan karyawan lewat API, sedangkan tes Create dan Delete membuatnya lewat form Add Employee karena form itu bagian dari yang diuji |
| Dialog konfirmasi tidak ditemukan | Menggunakan pencarian berdasarkan teks dialog yang tampil |
| Data sudah terhapus pada pengujian sebelumnya | Membuat data khusus untuk pengujian DELETE |
| Nilai setelah UPDATE tidak sesuai | Memeriksa nilai awal, nilai baru, dan hasil penyimpanan |
| Test case bergantung pada data test case lain | Menentukan data pengujian secara konsisten dan mengurangi ketergantungan antar-test |
| Cypress crash dengan `Error: * is not a valid URL` saat menjalankan beberapa file sekaligus di Microsoft Edge 159 (run 17 Desember 2026) | Ini error internal Cypress 16.2.1 saat berpindah ke file kedua, bukan bug aplikasi dan bukan kesalahan tes. Di Edge, setiap file dijalankan dengan perintah terpisah. Rincian percobaan dan penanganannya ada di [laporan bagian 7.2](docs/laporan-hasil-pengujian.md#72-run-17-desember-2026-microsoft-edge-159) |

### 12.1 Pembelajaran dari Proses Debugging

Salah satu pembelajaran penting dalam proyek ini adalah bahwa keberhasilan menjalankan perintah Cypress belum tentu berarti seluruh proses pengujian telah benar.

Contohnya, ketika proses pencarian menggunakan Employee ID yang tidak sesuai dengan data pada aplikasi, Cypress akan mengalami kegagalan pada assertion meskipun halaman Employee List berhasil dibuka.

Hal ini pernah terjadi pada tes READ dan UPDATE yang awalnya memakai Employee ID tetap. Setelah situs demo di-reset, karyawan dengan ID itu hilang dan tes gagal, padahal fitur aplikasinya berjalan normal. Masalah ini diselesaikan dengan membuat data uji sendiri di tes tersebut (`employeeIdUnik()` dan `cy.buatKaryawanApi()`), lalu menghapusnya kembali di `after()`.

Begitu juga ketika dialog konfirmasi memiliki struktur HTML yang berbeda dari selector yang digunakan, Cypress tidak akan menemukan elemen tersebut.

Oleh karena itu, proses debugging dilakukan dengan memperhatikan:

1. Kondisi aplikasi ketika pengujian berlangsung.
2. Struktur elemen HTML yang digunakan.
3. Selector yang diterapkan dalam kode.
4. Data yang digunakan pada setiap test case.
5. Pesan kesalahan yang ditampilkan Cypress Runner.
6. Hasil aktual setelah tindakan dilakukan.

Proses ini membantu kami memahami bahwa Automation Testing membutuhkan pemahaman terhadap aplikasi, alur bisnis, dan pengelolaan data pengujian.

---

## 13. Tim Pengembang

Proyek ini dikerjakan secara berkelompok untuk memenuhi tugas mata kuliah **Software Quality Assurance (SQA)**.

Berikut merupakan anggota kelompok yang terlibat:

| No. | NIM | Nama |
|---|---|---|
| 1 | 20240801059 | Adelia Rizky Cantika |
| 2 | 20240801157 | Dafa Rafi Nur Wansyah |
| 3 | 20240801102 | Ilham Firmansyah |
| 4 | 20240801234 | Muhammad Aditya |
| 5 | 20240801165 | Angga Aditya Nugraha |
| 6 | 20240801168 | Saelendra Farell Syahbana |

**Informasi Proyek:**

- Mata Kuliah: Software Quality Assurance (SQA)
- Jenis Proyek: Tugas Kelompok
- Bidang: Software Testing
- Objek Pengujian: OrangeHRM
- Modul: Personnel Information Management (PIM)
- Framework: Cypress
- Bahasa Pemrograman: JavaScript
- Metode: End-to-End Testing
- Tahun: 2026

---

## 14. Kesimpulan

Berdasarkan seluruh tahapan pengerjaan, proyek ini menerapkan pengujian otomatis menggunakan Cypress terhadap aplikasi OrangeHRM.

Pengujian difokuskan pada lima area (Login dan CRUD), yaitu Login, Create, Read, Update, dan Delete, dengan skenario positif dan negatif.

Melalui penerapan Cypress, proses pengujian dapat dilakukan secara lebih terstruktur dengan memanfaatkan perintah otomatis, selector, assertion, dan Cypress Runner.

Selain memahami bagaimana Automation Testing dijalankan, proyek ini juga memberikan pengalaman dalam menyusun test case, mengidentifikasi kesalahan, mengelola data pengujian, melakukan debugging, serta mengevaluasi hasil pengujian.

Penerapan konsep Software Quality Assurance dalam proyek ini membantu menunjukkan pentingnya pengujian perangkat lunak untuk memastikan bahwa fungsi aplikasi berjalan sesuai dengan kebutuhan.

Dengan demikian, proyek ini menjadi salah satu bentuk implementasi pembelajaran Software Quality Assurance melalui praktik pengujian aplikasi berbasis web.

---

## 15. Referensi dan Dokumentasi

Berikut merupakan referensi resmi yang digunakan sebagai sumber pembelajaran dan dokumentasi teknis:

1. Cypress Documentation  
   https://docs.cypress.io/

2. Cypress API Documentation  
   https://docs.cypress.io/api/table-of-contents

3. OrangeHRM Official Website  
   https://www.orangehrm.com/

4. OrangeHRM Open Source Demo  
   https://opensource-demo.orangehrmlive.com/

5. Node.js Documentation  
   https://nodejs.org/docs/

---

**Software Quality Assurance Project**

OrangeHRM Automated Testing using Cypress

Dikembangkan sebagai bagian dari pemenuhan tugas kelompok mata kuliah Software Quality Assurance (SQA).

**Kelompok 1 SQA - 2026**