
import { employeeIdUnik } from '../support/utils';

describe('OrangeHRM - Update Employee Testing', () => {

  // Data karyawan dibuat sendiri sebelum tes (lihat beforeEach),
  // supaya tes tidak bergantung pada data yang bisa hilang saat situs demo di-reset.
  const employee = {
    employeeId: employeeIdUnik(),
    firstName: 'SQA',
    middleName: 'Automation',
    lastName: 'Kelompok1',
    newMiddleName: 'AutomationUpdated',
  };

  beforeEach(() => {

    // Login ke OrangeHRM
    cy.visit('/web/index.php/auth/login');

    cy.get('input[name="username"]').type('Admin');
    cy.get('input[name="password"]').type('admin123');
    cy.get('button[type="submit"]').click();

    cy.url().should('include', '/dashboard/index');

    // Menyiapkan data karyawan yang akan diubah
    cy.buatKaryawanApi(employee);

  });

  after(() => {
    // Menghapus data tes setelah selesai
    cy.login();
    cy.hapusKaryawanByEmployeeId([employee.employeeId]);
  });

  it('TC-UPDATE-001 - Berhasil memperbarui data karyawan', () => {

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

    cy.contains('Personal Details')
      .should('be.visible');

    // Memastikan input nama tengah tersedia
    cy.get('input[name="middleName"]')
      .should('be.visible');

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

    // Log hasil pengujian
    cy.log('UPDATE EMPLOYEE BERHASIL');
    cy.log(`Employee ID: ${employee.employeeId}`);
    cy.log(`Middle Name: ${employee.newMiddleName}`);

    // Pastikan tidak ada loader yang masih tampil saat tes selesai,
    // supaya screenshot dan video akhir memperlihatkan data dengan jelas
    cy.tungguFormSiap();

  });

});
