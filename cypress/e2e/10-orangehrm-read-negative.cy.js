
// =====================================================
// READ EMPLOYEE - NEGATIVE & EDGE CASE TESTING
// Penanggung jawab: Read Tester
//
// Setiap tes memeriksa perilaku yang SEHARUSNYA terjadi.
// Tes MERAH (FAIL) = aplikasi tidak berperilaku seperti seharusnya
// -> dicatat sebagai temuan di docs/laporan-hasil-pengujian.md
// =====================================================

import { employeeIdUnik } from '../support/utils';

describe('OrangeHRM - Read Employee Negative Testing', () => {

  const idDipakai = [];

  function cariEmployeeId(teks) {
    cy.inputEmployeeId().clear().type(teks);
    cy.contains('button', 'Search').click();
  }

  beforeEach(() => {
    cy.login();
    cy.visit('/web/index.php/pim/viewEmployeeList');
    cy.contains('h5', 'Employee Information').should('be.visible');
  });

  after(() => {
    cy.login();
    cy.hapusKaryawanByEmployeeId(idDipakai);
  });

  it('TC-READ-N01 - Mencari Employee ID yang tidak ada menampilkan "No Records Found"', () => {
    cariEmployeeId('TIDAKADA99');

    cy.contains('No Records Found', { timeout: 15000 })
      .should('be.visible');
    cy.get('.oxd-table-card').should('not.exist');
  });

  it('TC-READ-N02 - Spasi di depan/belakang Employee ID tetap menemukan karyawan', () => {
    const id = employeeIdUnik();
    idDipakai.push(id);
    cy.buatKaryawanApi({ firstName: 'Spasi', lastName: 'Pencarian', employeeId: id });

    // Pengguna sering tidak sengaja menyalin ID beserta spasi
    cariEmployeeId(`  ${id}  `);

    cy.contains('.oxd-table-row', id, { timeout: 15000 })
      .should('be.visible');
  });

  it('TC-READ-N03 - Input berbentuk SQL Injection tidak membocorkan data', () => {
    // Pantau request pencarian ke server
    cy.intercept({ method: 'GET', url: /\/api\/v2\/pim\/employees\?.*employeeId=/ }).as('cari');

    cariEmployeeId("' OR '1'='1");

    // Kalau rentan, server akan mengirim SEMUA data karyawan.
    // Seharusnya server menolak input ini atau mengirim 0 data.
    cy.wait('@cari').then(({ response }) => {
      cy.log(`Status dari server: ${response.statusCode}`);
      const jumlahData = response.statusCode === 200 ? response.body.data.length : 0;
      expect(jumlahData, 'jumlah data karyawan yang dikirim server').to.eq(0);
    });
  });

  it('TC-READ-N04 - Input Employee ID tidak valid menampilkan pesan ke pengguna', () => {
    cy.intercept({ method: 'GET', url: /\/api\/v2\/pim\/employees\?.*employeeId=/ }).as('cari');

    cariEmployeeId("' OR '1'='1");
    cy.wait('@cari');

    // Pengguna harus diberi tahu: "No Records Found" atau pesan input tidak valid,
    // bukan dibiarkan tanpa penjelasan.
    cy.contains(/No Records Found|Invalid/, { timeout: 15000 })
      .should('be.visible')
      .invoke('text')
      .then((teks) => cy.log(`Pesan yang tampil: ${teks}`));

    // Bukti visual untuk laporan
    cy.screenshot('TC-READ-N04-pesan-input-tidak-valid', { capture: 'viewport' });
  });

});
