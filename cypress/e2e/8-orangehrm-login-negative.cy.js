
// =====================================================
// LOGIN - NEGATIVE & EDGE CASE TESTING
// Penanggung jawab: Login Tester
//
// Setiap tes memeriksa perilaku yang SEHARUSNYA terjadi.
// Kalau tes MERAH (FAIL), berarti aplikasi tidak berperilaku
// seperti seharusnya -> dicatat sebagai temuan (bug) di
// docs/laporan-hasil-pengujian.md
// =====================================================

describe('OrangeHRM - Login Negative Testing', () => {

  const halamanLogin = '/web/index.php/auth/login';
  const halamanDashboard = '/web/index.php/dashboard/index';

  // Mengisi form login. Kolom yang dikosongkan ('') tidak diketik.
  function isiLogin(username, password) {
    if (username) {
      cy.get('input[name="username"]').type(username);
    }
    if (password) {
      cy.get('input[name="password"]').type(password);
    }
    cy.get('button[type="submit"]').click();
  }

  // Aplikasi kadang melempar error JavaScript sendiri (mis. saat request
  // Dashboard masih berjalan ketika logout). Error itu dicatat sebagai
  // observasi OBS-02 di laporan, dan diabaikan di tes tertentu supaya
  // pengecekan utamanya tetap berjalan.
  function abaikanErrorJsAplikasi() {
    cy.on('uncaught:exception', (err) => {
      Cypress.log({ name: 'error aplikasi', message: err.message });
      return false;
    });
  }

  beforeEach(() => {
    cy.visit(halamanLogin);
  });

  it('TC-LOGIN-N01 - Password salah harus ditolak', () => {
    isiLogin('Admin', 'passwordSalah');

    cy.contains('.oxd-alert-content-text', 'Invalid credentials')
      .should('be.visible');
    cy.url().should('include', '/auth/login');
  });

  it('TC-LOGIN-N02 - Username yang tidak terdaftar harus ditolak', () => {
    isiLogin('userTidakAda', 'admin123');

    cy.contains('.oxd-alert-content-text', 'Invalid credentials')
      .should('be.visible');
    cy.url().should('include', '/auth/login');
  });

  it('TC-LOGIN-N03 - Username dan password kosong menampilkan "Required"', () => {
    isiLogin('', '');

    cy.get('.oxd-input-field-error-message')
      .should('have.length', 2)
      .each(($pesan) => {
        expect($pesan.text().trim()).to.eq('Required');
      });
    cy.url().should('include', '/auth/login');
  });

  it('TC-LOGIN-N04 - Password harus case-sensitive ("ADMIN123" ditolak)', () => {
    isiLogin('Admin', 'ADMIN123');

    cy.contains('.oxd-alert-content-text', 'Invalid credentials')
      .should('be.visible');
    cy.url().should('include', '/auth/login');
  });

  it('TC-LOGIN-N05 - Membuka Dashboard tanpa login diarahkan ke halaman login', () => {
    cy.visit(halamanDashboard);

    cy.url().should('include', '/auth/login');
    cy.get('input[name="username"]').should('be.visible');
  });

  it('TC-LOGIN-N06 - Setelah logout, Dashboard tidak bisa dibuka lagi', () => {
    abaikanErrorJsAplikasi();
    isiLogin('Admin', 'admin123');
    cy.url().should('include', '/dashboard/index');

    // Logout lewat menu user di pojok kanan atas
    cy.get('.oxd-userdropdown-tab').click();
    cy.contains('a', 'Logout').click();
    cy.url().should('include', '/auth/login');

    // Coba buka Dashboard lagi lewat URL
    cy.visit(halamanDashboard);
    cy.url().should('include', '/auth/login');
  });

  it('TC-LOGIN-N07 - Password yang diketik disamarkan (tidak terlihat)', () => {
    cy.get('input[name="password"]')
      .type('rahasia')
      .should('have.attr', 'type', 'password');
  });

  // Ditaruh paling akhir: tes ini mencoba login salah berkali-kali.
  it('TC-LOGIN-N08 - Setelah 5x password salah, login berikutnya harus diblokir sementara', () => {
    abaikanErrorJsAplikasi();

    // 5x percobaan password salah (simulasi orang menebak password).
    // Setiap percobaan dimulai dari halaman login yang baru dibuka dan tanpa alert,
    // supaya alert "Invalid credentials" yang dicek benar-benar milik percobaan itu,
    // bukan sisa percobaan sebelumnya. Tanpa ini, tes bisa mengetik saat halaman
    // masih dimuat ulang (race condition, lihat Kendala di laporan).
    for (let i = 1; i <= 5; i++) {
      cy.visit(halamanLogin);
      cy.get('.oxd-alert-content-text').should('not.exist');
      isiLogin('Admin', `tebakan${i}`);
      cy.contains('.oxd-alert-content-text', 'Invalid credentials').should('be.visible');
    }

    // Buka ulang halaman login supaya alert dari percobaan ke-5 hilang,
    // agar alert yang dicek di bawah benar-benar dari percobaan ke-6.
    cy.visit(halamanLogin);
    cy.get('.oxd-alert-content-text').should('not.exist');

    // Percobaan ke-6 dengan password BENAR.
    // Perilaku aman (rekomendasi OWASP): akun dikunci sementara / ada
    // CAPTCHA / ada pesan peringatan, sehingga login ini TIDAK langsung berhasil.
    isiLogin('Admin', 'admin123');

    cy.get('.oxd-alert-content-text', { timeout: 15000 })
      .should('be.visible');
    cy.url().should('include', '/auth/login');
  });

});
