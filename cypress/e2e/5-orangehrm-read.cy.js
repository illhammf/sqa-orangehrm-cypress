
import { employeeIdUnik } from '../support/utils';

describe('OrangeHRM - Read Employee Testing', () => {

  // Data karyawan dibuat sendiri sebelum tes (lihat beforeEach),
  // supaya tes tidak bergantung pada data yang bisa hilang saat situs demo di-reset.
  const employee = {
    employeeId: employeeIdUnik(),
    firstName: 'SQA',
    middleName: 'Automation',
    lastName: 'Kelompok1',
  };

  beforeEach(() => {

    // Login
    cy.visit('/web/index.php/auth/login');

    cy.get('input[name="username"]')
      .should('be.visible')
      .type('Admin');

    cy.get('input[name="password"]')
      .should('be.visible')
      .type('admin123');

    cy.get('button[type="submit"]').click();

    cy.url().should('include', '/dashboard/index');

    // Menyiapkan data karyawan yang akan dicari
    cy.buatKaryawanApi(employee);

  });

  after(() => {
    // Menghapus data tes setelah selesai
    cy.login();
    cy.hapusKaryawanByEmployeeId([employee.employeeId]);
  });

  it('TC-READ-001 - Berhasil mencari data karyawan berdasarkan Employee ID', () => {

    // STEP 1 - Membuka Employee List
    cy.visit('/web/index.php/pim/viewEmployeeList');

    cy.contains('Employee Information')
      .should('be.visible');

    // STEP 2 - Mengisi Employee ID
    cy.contains('label', /^Employee Id$/)
      .closest('.oxd-input-group')
      .find('input')
      .should('be.visible')
      .clear()
      .type(employee.employeeId);

    // STEP 3 - Melakukan pencarian
    cy.contains('button', 'Search')
      .click();

    // STEP 4 - Memastikan data ditemukan

    cy.contains('.oxd-table-cell', employee.employeeId, {
    timeout: 15000
    })
    .should('be.visible');

    // STEP 5 - Memverifikasi informasi karyawan

    cy.contains('.oxd-table-row', employee.employeeId)
    .within(() => {

        cy.contains(employee.firstName)
        .should('be.visible');

        cy.contains(employee.middleName)
        .should('be.visible');

        cy.contains(employee.lastName)
        .should('be.visible');

    });

    // STEP 6 - Log hasil pengujian
    cy.log('READ EMPLOYEE BERHASIL');

    cy.log(`Employee ID: ${employee.employeeId}`);

    cy.log(
      `Employee Name: ${employee.firstName} ${employee.middleName} ${employee.lastName}`
    );

  });

});
