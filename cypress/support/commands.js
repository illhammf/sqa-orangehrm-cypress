// ***********************************************
// Custom command untuk pengujian OrangeHRM.
// Dipakai oleh file tes negatif (8–12) dan tes Read/Update
// supaya langkah yang berulang (login, membuat data, menghapus data)
// cukup ditulis sekali di sini.
// ***********************************************

const API_EMPLOYEES = '/web/index.php/api/v2/pim/employees';

// Login sebagai Admin. cy.session menyimpan cookie login,
// jadi tes berikutnya tidak perlu mengisi form login lagi.
Cypress.Commands.add('login', (username = 'Admin', password = 'admin123') => {
  cy.session([username, password], () => {
    cy.visit('/web/index.php/auth/login');
    cy.get('input[name="username"]').type(username);
    cy.get('input[name="password"]').type(password, { log: false });
    cy.get('button[type="submit"]').click();
    cy.url().should('include', '/dashboard/index');
  });
});

// Membuat karyawan lewat API OrangeHRM (lebih cepat daripada mengisi form).
// Dipakai untuk MENYIAPKAN data tes, bukan untuk menguji fitur Create.
// Hasil: objek karyawan dari server, termasuk empNumber.
Cypress.Commands.add('buatKaryawanApi', (karyawan) => {
  return cy
    .request('POST', API_EMPLOYEES, {
      firstName: karyawan.firstName,
      middleName: karyawan.middleName || '',
      lastName: karyawan.lastName,
      employeeId: karyawan.employeeId,
    })
    .its('body.data');
});

// Menghapus karyawan berdasarkan Employee ID (bersih-bersih setelah tes).
// Situs demo dipakai banyak orang, jadi data tes sebaiknya tidak ditinggal.
Cypress.Commands.add('hapusKaryawanByEmployeeId', (employeeIds) => {
  employeeIds.forEach((employeeId) => {
    cy.request({ url: `${API_EMPLOYEES}?nameOrId=${encodeURIComponent(employeeId)}`, failOnStatusCode: false })
      .then((res) => {
        const ids = ((res.body && res.body.data) || [])
          .filter((emp) => emp.employeeId === employeeId)
          .map((emp) => emp.empNumber);
        if (ids.length > 0) {
          cy.request({ method: 'DELETE', url: API_EMPLOYEES, body: { ids }, failOnStatusCode: false });
        }
      });
  });
});

// Input Employee Id (dipakai di Add Employee, Personal Details, dan Employee List).
Cypress.Commands.add('inputEmployeeId', () => {
  return cy.contains('label', /^Employee Id$/).closest('.oxd-input-group').find('input');
});

// Pesan error validasi di bawah sebuah field, dicari berdasarkan label field-nya.
Cypress.Commands.add('pesanErrorField', (label) => {
  return cy.contains('label', label).closest('.oxd-input-group').find('.oxd-input-field-error-message');
});
