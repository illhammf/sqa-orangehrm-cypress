
// =====================================================
// DELETE EMPLOYEE - NEGATIVE & EDGE CASE TESTING
// Penanggung jawab: Delete Tester
//
// Setiap tes memeriksa perilaku yang SEHARUSNYA terjadi.
// Tes MERAH (FAIL) = aplikasi tidak berperilaku seperti seharusnya
// -> dicatat sebagai temuan di docs/laporan-hasil-pengujian.md
// =====================================================

import { employeeIdUnik } from '../support/utils';

describe('OrangeHRM - Delete Employee Negative Testing', () => {

  const idDipakai = [];
  let karyawan;

  function cariDiEmployeeList(id) {
    cy.visit('/web/index.php/pim/viewEmployeeList');
    cy.contains('h5', 'Employee Information').should('be.visible');
    cy.inputEmployeeId().clear().type(id);
    cy.contains('button', 'Search').click();
    cy.contains('.oxd-table-row', id, { timeout: 15000 }).should('be.visible');
  }

  function klikDeleteDiBaris(id) {
    cy.contains('.oxd-table-row', id).within(() => {
      // Tombol terakhir di baris = ikon tempat sampah (Delete)
      cy.get('button').last().click();
    });
    cy.contains('Are you Sure?').should('be.visible');
  }

  beforeEach(() => {
    cy.login();

    const id = employeeIdUnik();
    idDipakai.push(id);
    cy.buatKaryawanApi({ firstName: 'Delete', lastName: 'Negatif', employeeId: id })
      .then((data) => {
        karyawan = data;
      });
  });

  after(() => {
    cy.login();
    cy.hapusKaryawanByEmployeeId(idDipakai);
  });

  it('TC-DELETE-N01 - Klik "No, Cancel" di dialog konfirmasi tidak menghapus data', () => {
    cariDiEmployeeList(karyawan.employeeId);
    klikDeleteDiBaris(karyawan.employeeId);

    cy.contains('button', 'No, Cancel').click();

    // Dialog tertutup dan data masih ada
    cy.contains('Are you Sure?').should('not.exist');
    cy.reload();
    cy.inputEmployeeId().clear().type(karyawan.employeeId);
    cy.contains('button', 'Search').click();
    cy.contains('.oxd-table-row', karyawan.employeeId, { timeout: 15000 })
      .should('be.visible');
  });

  it('TC-DELETE-N02 - Halaman karyawan yang sudah dihapus tidak bisa dibuka lewat URL', () => {
    cariDiEmployeeList(karyawan.employeeId);
    klikDeleteDiBaris(karyawan.employeeId);
    cy.contains('button', 'Yes, Delete').click();
    cy.contains('.oxd-toast', 'Successfully Deleted', { timeout: 15000 }).should('be.visible');

    // Coba buka lagi halaman detailnya lewat URL lama
    cy.visit(`/web/index.php/pim/viewPersonalDetails/empNumber/${karyawan.empNumber}`);

    // Seharusnya tidak menampilkan data karyawan yang sudah dihapus
    cy.contains('No Records Found', { timeout: 15000 }).should('be.visible');
    cy.get('input[name="firstName"]').should('not.exist');
  });

});
