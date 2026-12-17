
// =====================================================
// CREATE EMPLOYEE - NEGATIVE & EDGE CASE TESTING
// Penanggung jawab: Create Tester
//
// Setiap tes memeriksa perilaku yang SEHARUSNYA terjadi.
// Tes MERAH (FAIL) = aplikasi tidak berperilaku seperti seharusnya
// -> dicatat sebagai temuan di docs/laporan-hasil-pengujian.md
// =====================================================

import { employeeIdUnik } from '../support/utils';

describe('OrangeHRM - Create Employee Negative Testing', () => {

  // Semua Employee ID yang dipakai di file ini, untuk dihapus di akhir
  const idDipakai = [];

  function idBaru() {
    const id = employeeIdUnik();
    idDipakai.push(id);
    return id;
  }

  function isiNama(firstName, lastName) {
    if (firstName) {
      cy.get('input[name="firstName"]').type(firstName);
    }
    if (lastName) {
      cy.get('input[name="lastName"]').type(lastName);
    }
  }

  function isiEmployeeId(id) {
    cy.inputEmployeeId().clear().type(id);
  }

  function klikSave() {
    cy.get('button[type="submit"]').click();
  }

  beforeEach(() => {
    cy.login();
    cy.visit('/web/index.php/pim/addEmployee');
    cy.contains('h6', 'Add Employee').should('be.visible');

    // Tunggu Employee Id terisi otomatis oleh aplikasi,
    // supaya isian kita tidak tertimpa.
    cy.inputEmployeeId().should('not.have.value', '');

    // Employee Id bisa terisi lebih dulu sementara form masih tertutup loader.
    // Tunggu loader hilang supaya cy.type() tidak mengenai overlay (lihat laporan §7.2).
    cy.tungguFormSiap();
  });

  after(() => {
    // Bersih-bersih data tes yang sempat tersimpan
    cy.login();
    cy.hapusKaryawanByEmployeeId(idDipakai);
  });

  it('TC-CREATE-N01 - First Name dan Last Name kosong harus ditolak', () => {
    klikSave();

    cy.pesanErrorField('Employee Full Name')
      .should('have.length', 2)
      .each(($pesan) => {
        expect($pesan.text().trim()).to.eq('Required');
      });
    cy.url().should('include', '/pim/addEmployee');
  });

  it('TC-CREATE-N02 - Nama yang hanya berisi spasi harus ditolak', () => {
    isiNama('   ', '   ');
    isiEmployeeId(idBaru());
    klikSave();

    cy.contains('.oxd-input-field-error-message', 'Required')
      .should('be.visible');
    cy.url().should('include', '/pim/addEmployee');
  });

  it('TC-CREATE-N03 - First Name lebih dari 30 karakter harus ditolak', () => {
    isiNama('A'.repeat(31), 'Panjang');

    cy.contains('.oxd-input-field-error-message', 'Should not exceed 30 characters')
      .should('be.visible');
  });

  it('TC-CREATE-N04 - Employee ID yang sudah dipakai harus ditolak', () => {
    // Siapkan karyawan lain yang sudah memakai ID ini
    const idSudahAda = idBaru();
    cy.buatKaryawanApi({ firstName: 'Sudah', lastName: 'Ada', employeeId: idSudahAda });

    isiNama('Duplikat', 'Testing');
    isiEmployeeId(idSudahAda);

    cy.pesanErrorField('Employee Id')
      .should('be.visible')
      .and('contain.text', 'Employee Id already exists');
  });

  it('TC-CREATE-N05 - Nama berisi angka dan simbol harus ditolak', () => {
    isiNama('12345', '@#$%^&*');
    isiEmployeeId(idBaru());
    klikSave();

    // Nama orang seharusnya tidak berisi angka / simbol saja
    cy.get('.oxd-input-field-error-message', { timeout: 15000 })
      .should('be.visible');
    cy.url().should('include', '/pim/addEmployee');
  });

  it('TC-CREATE-N06 - Kode HTML/script di nama tidak boleh dijalankan (XSS)', () => {
    const namaBerbahaya = '<img src=x onerror=alert(1)>';
    const id = idBaru();

    // Kalau script berhasil jalan, akan muncul alert -> kita pantau
    const alertMuncul = cy.stub().as('alertMuncul');
    cy.on('window:alert', alertMuncul);

    isiNama(namaBerbahaya, 'XSS');
    isiEmployeeId(id);
    klikSave();
    cy.location('pathname', { timeout: 30000 }).should('include', '/pim/viewPersonalDetails/');

    // Nama harus tampil sebagai teks biasa di Employee List
    cy.visit('/web/index.php/pim/viewEmployeeList');
    cy.inputEmployeeId().type(id);
    cy.contains('button', 'Search').click();
    cy.contains('.oxd-table-row', id, { timeout: 15000 })
      .should('contain.text', namaBerbahaya);

    cy.get('@alertMuncul').should('not.have.been.called');
  });

  it('TC-CREATE-N07 - Employee ID lebih dari 10 karakter harus ditolak', () => {
    isiNama('Id', 'Panjang');
    isiEmployeeId('12345678901');

    cy.pesanErrorField('Employee Id')
      .should('be.visible')
      .and('contain.text', 'Should not exceed 10 characters');
  });

  it('TC-CREATE-N08 - ID yang baru dipakai karyawan lain saat form terbuka tetap ditolak server', () => {
    // Pembanding untuk TC-UPDATE-N06: form Add Employee sudah terbuka,
    // lalu admin lain membuat karyawan dengan ID yang sama.
    const idLain = idBaru();
    cy.buatKaryawanApi({ firstName: 'Admin2', lastName: 'Buat', employeeId: idLain });

    isiNama('Balapan', 'Data');
    isiEmployeeId(idLain);
    klikSave();

    // Tunggu aplikasi merespons: toast (berhasil/gagal) atau pesan error di form
    cy.get('.oxd-toast, .oxd-input-field-error-message', { timeout: 15000 })
      .should('exist');

    // Cek langsung ke server: pemilik ID ini harus tetap hanya 1
    cy.request(`/web/index.php/api/v2/pim/employees?nameOrId=${idLain}`).then((res) => {
      const pemilik = res.body.data.filter((emp) => emp.employeeId === idLain);
      expect(pemilik, 'jumlah karyawan yang memakai Employee ID yang sama').to.have.length(1);
    });
  });

});
