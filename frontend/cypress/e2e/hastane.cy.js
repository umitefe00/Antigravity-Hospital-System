describe('Antigravity Hastane Sistemi - Kapsamlı E2E Testleri', () => {
  
  beforeEach(() => {
    // Her testten önce API dinleyicisini başlat ve sayfaya git
    cy.intercept('GET', '/doctors').as('getDoctors');
    cy.visit('/index.html');
    cy.wait(500); // Sayfa otursun
  });

  // TEST 1: Temel Görünüm
  it('1. Sayfa yüklenmeli ve Fizik Motoru (Canvas) çalışmalı', () => {
    cy.get('canvas').should('be.visible');
    cy.title().should('include', 'Antigravity Hastane');
    cy.wait('@getDoctors').its('response.statusCode').should('eq', 200);
  });

  // TEST 2: Admin Paneli Kontrolü
  it('2. Admin Paneli açılmalı ve kapatılmalı', () => {
    cy.get('#admin-btn').should('be.visible').click();
    cy.wait(1000); 
    cy.get('#admin-panel').should('be.visible');
    cy.contains('Hastane Raporu');
    cy.contains('Kapat').click();
    cy.get('#admin-panel').should('not.be.visible');
  });

  // TEST 3: Başarılı Randevu Akışı
  it('3. Başarılı randevu alma işlemi', () => {
    cy.window().then((win) => {
      win.openModal({ id: 1, name: 'Test Doktoru', branch: 'Kardiyoloji', color: 'red', is_available: true });
    });

    cy.get('#modal').should('be.visible');
    cy.get('#patient-name').type('Efe Basarili Hasta'); 
    cy.wait(1000); 

    cy.intercept('POST', '/appointments').as('createAppointment');
    cy.get('button.save').click();

    cy.wait('@createAppointment').its('response.statusCode').should('eq', 201);
  });

  // TEST 4: Negatif Test - Boş İsim Kontrolü
  it('4. İsim girilmezse sistem uyarı vermeli (Negatif Test)', () => {
    cy.window().then((win) => {
      win.openModal({ id: 2, name: 'Dr. Kontrol', branch: 'Dahiliye', color: 'blue', is_available: true });
    });

    cy.get('#patient-name').should('be.empty');
    cy.wait(500);

    const stub = cy.stub();  
    cy.on('window:alert', stub);

    cy.get('button.save').click()
      .then(() => {
        // index.html'deki mesajla birebir aynı
        expect(stub).to.be.calledWith('İsim giriniz.');
      });
    
    cy.wait(1000); 
  });

  // TEST 5: Veri Bütünlüğü - Scroll Düzeltmesi Yapıldı
  it('5. Eklenen randevu Admin tablosunda görünmeli (Data Integrity)', () => {
    const uniquePatientName = 'VIP Hasta ' + Date.now();

    // Randevu Ekle
    cy.window().then((win) => {
      win.openModal({ id: 3, name: 'Dr. Veri', branch: 'Cerrah', color: 'green', is_available: true });
    });
    cy.get('#patient-name').type(uniquePatientName);
    cy.intercept('POST', '/appointments').as('saveAppt');
    cy.get('button.save').click();
    cy.wait('@saveAppt');

    cy.wait(2000); // Sayfa yenilenmesini bekle
    
    // Admin Panelini Aç
    cy.get('#admin-btn').click();
    cy.wait(1000);

    // DÜZELTME BURADA: scrollIntoView() ekledik.
    // Bu komut, element ekranın dışında kalsa bile oraya kaydırıp kontrol eder.
    cy.get('#report-body')
      .contains(uniquePatientName)
      .scrollIntoView()
      .should('be.visible');
      
    cy.wait(2000); // Video için bekle
  });
});