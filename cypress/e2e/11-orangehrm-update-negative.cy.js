
// =====================================================
// UPDATE EMPLOYEE - NEGATIVE & EDGE CASE TESTING
// Penanggung jawab: Update Tester
//
// Setiap tes memeriksa perilaku yang SEHARUSNYA terjadi.
// Tes MERAH (FAIL) = aplikasi tidak berperilaku seperti seharusnya
// -> dicatat sebagai temuan di docs/laporan-hasil-pengujian.md
// =====================================================

import { employeeIdUnik } from '../support/utils';

describe('OrangeHRM - Update Employee Negative Testing', () => {

  const idDipakai = [];
  let karyawan; // karyawan yang dibuat ulang untuk setiap tes

  function bukaPersonalDetails() {
    cy.visit(`/web/index.php/pim/viewPersonalDetails/empNumber/${karyawan.empNumber}`);
    cy.contains('h6', 'Personal Details').should('be.visible');
    // Tunggu data karyawan selesai dimuat ke form
    cy.get('input[name="firstName"]').should('have.value', karyawan.firstName);
    // Lalu tunggu semua loader hilang supaya input tidak tertutup overlay
    cy.tungguFormSiap();
  }

  // Tombol Save milik form Personal Details (form pertama di halaman)
  function klikSavePersonalDetails() {
    cy.get('form').first().find('button[type="submit"]').click();
  }

  beforeEach(() => {
    cy.login();

    const id = employeeIdUnik();
    idDipakai.push(id);
    cy.buatKaryawanApi({ firstName: 'Update', middleName: 'Awal', lastName: 'Negatif', employeeId: id })
      .then((data) => {
        karyawan = data;
      });

    cy.then(() => bukaPersonalDetails());
  });

  after(() => {
    cy.login();
    cy.hapusKaryawanByEmployeeId(idDipakai);
  });

  it('TC-UPDATE-N01 - Mengosongkan First Name lalu Save harus ditolak', () => {
    cy.get('input[name="firstName"]').clear();
    klikSavePersonalDetails();

    cy.contains('.oxd-input-field-error-message', 'Required')
      .should('be.visible');

    // Data lama harus tetap tersimpan
    cy.reload();
    cy.get('input[name="firstName"]').should('have.value', karyawan.firstName);
  });

  it('TC-UPDATE-N02 - First Name lebih dari 30 karakter harus ditolak', () => {
    cy.get('input[name="firstName"]').clear().type('B'.repeat(31));

    cy.contains('.oxd-input-field-error-message', 'Should not exceed 30 characters')
      .should('be.visible');
  });

  it('TC-UPDATE-N03 - Mengganti Employee ID menjadi ID karyawan lain (yang ada di daftar awal) ditolak', () => {
    // Halaman edit memuat daftar karyawan dari GET /api/v2/pim/employees
    // (hanya 50 data pertama) untuk mengecek ID ganda. Ambil ID dari daftar itu.
    cy.request('/web/index.php/api/v2/pim/employees').then((res) => {
      const lain = res.body.data.find(
        (emp) => emp.employeeId && emp.empNumber !== karyawan.empNumber,
      );

      cy.inputEmployeeId().clear().type(lain.employeeId);
      klikSavePersonalDetails();

      cy.pesanErrorField('Employee Id')
        .should('be.visible')
        .and('contain.text', 'Employee Id already exists');
    });
  });

  it('TC-UPDATE-N04 - Tanggal lahir di masa depan harus ditolak', () => {
    const inputTanggalLahir = () =>
      cy.contains('label', 'Date of Birth').closest('.oxd-input-group').find('input');

    // Format tanggal mengikuti placeholder aplikasi (mis. yyyy-dd-mm)
    inputTanggalLahir()
      .invoke('attr', 'placeholder')
      .then((format) => {
        const tanggalMasaDepan = format
          .replace('yyyy', '2099')
          .replace('mm', '01')
          .replace('dd', '15');

        inputTanggalLahir().clear().type(tanggalMasaDepan);
      });

    // Tutup kalender dengan klik judul halaman, lalu simpan
    cy.contains('h6', 'Personal Details').click();
    klikSavePersonalDetails();

    // Tunggu aplikasi merespons: toast (berhasil/gagal) atau pesan error di form
    cy.get('.oxd-toast, .oxd-input-field-error-message', { timeout: 15000 })
      .should('exist');

    // Muat ulang halaman, lalu cek apa yang benar-benar tersimpan.
    // Orang belum lahir tidak mungkin jadi karyawan -> tanggal 2099 tidak boleh tersimpan.
    cy.reload();
    cy.get('input[name="firstName"]').should('have.value', karyawan.firstName);
    // Tunggu form selesai dimuat, supaya tanggal yang dicek (dan yang terekam
    // di screenshot) adalah nilai yang benar-benar tersimpan
    cy.tungguFormSiap();
    inputTanggalLahir().should('not.have.value', '').invoke('val').then((nilai) => {
      expect(nilai, 'Date of Birth yang tersimpan').not.to.include('2099');
    });
  });

  it('TC-UPDATE-N05 - Perubahan yang tidak di-Save tidak ikut tersimpan', () => {
    cy.get('input[name="middleName"]').clear().type('TidakDisimpan');

    // Pindah halaman tanpa menekan Save
    cy.visit('/web/index.php/pim/viewEmployeeList');
    cy.contains('h5', 'Employee Information').should('be.visible');

    // Kembali: nilai lama harus tetap
    bukaPersonalDetails();
    cy.get('input[name="middleName"]').should('have.value', karyawan.middleName);
  });

  it('TC-UPDATE-N06 - Mengganti Employee ID menjadi ID karyawan yang baru dibuat harus ditolak', () => {
    // Karyawan lain yang memakai ID ini sudah ada SEBELUM halaman edit dibuka,
    // tetapi tidak termasuk 50 data pertama yang dimuat halaman.
    const idLain = employeeIdUnik();
    idDipakai.push(idLain);
    // Halaman edit hanya memuat 50 karyawan pertama, diurutkan berdasarkan nama belakang.
    // Nama belakang diawali "Zzz" supaya karyawan ini berada di urutan akhir dan
    // tidak ikut dimuat, selama situs demo berisi lebih dari 50 karyawan.
    cy.buatKaryawanApi({ firstName: 'Pemilik', lastName: 'ZzzIdBaru', employeeId: idLain });

    // Prasyarat: pemilik ID tidak termasuk daftar yang dimuat halaman edit.
    // Kalau situs demo baru di-reset (50 karyawan atau kurang), prasyarat ini tidak
    // terpenuhi dan tes berhenti di sini. Hasilnya dicatat Blocked, bukan PASS palsu.
    cy.request('/web/index.php/api/v2/pim/employees').then((res) => {
      const idDimuat = res.body.data.map((emp) => emp.employeeId);
      expect(idDimuat, 'PRASYARAT: pemilik ID tidak termasuk 50 karyawan yang dimuat halaman edit')
        .not.to.include(idLain);
    });

    bukaPersonalDetails();

    cy.inputEmployeeId().clear().type(idLain);
    klikSavePersonalDetails();

    // Tunggu aplikasi merespons: toast (berhasil/gagal) atau pesan error di form
    cy.get('.oxd-toast, .oxd-input-field-error-message', { timeout: 15000 })
      .should('exist');

    // Cek langsung ke server: Employee ID harus unik, jadi pemiliknya hanya 1
    cy.request(`/web/index.php/api/v2/pim/employees?nameOrId=${idLain}`).then((res) => {
      const pemilik = res.body.data.filter((emp) => emp.employeeId === idLain);
      cy.log(`Karyawan dengan ID ${idLain}: ${pemilik.map((e) => `${e.firstName} ${e.lastName}`).join(', ')}`);
      expect(pemilik, 'jumlah karyawan yang memakai Employee ID yang sama').to.have.length(1);
    });
  });

});
