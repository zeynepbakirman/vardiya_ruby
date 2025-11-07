// cypress/e2e/shifts_functional.cy.js (İşlemler Yavaşlatıldı)

describe('Vardiya Yönetimi', () => {

    it('Vardiya oluşturma ve silme işlevi doğru çalışmalı', () => {

        const testBaslik = 'Yeni Test Vardiyasi ' + Date.now();

        // 1. Anasayfayı ziyaret et ve 2 saniye bekle
        cy.visit('http://localhost:3001');
        cy.wait(2000); // ◀️ 2 saniye bekle

        // 2. Yeni vardiya oluştur (Yazma işlemi yavaşlatıldı)
        cy.get('input[name="title"]').type(testBaslik);
        cy.wait(500); // Yazdıktan sonra yarım saniye bekle

        cy.get('textarea[name="content"]').type('Cypress tarafından oluşturulmuş test kaydı.');
        cy.wait(1000); // 1 saniye bekle

        // 3. Formu gönder
        cy.contains('Vardiya Oluştur').click();
        cy.wait(3000); // ◀️ 3 saniye bekle (Sayfanın yenilenmesini izlemek için)

        // 4. Yeni oluşturulan başlığın sayfada göründüğünü kontrol et
        cy.contains('h2', testBaslik).should('be.visible');
        cy.wait(2000); // ◀️ 2 saniye bekle

        // 5. Silme işlemini yap

        // a. Silinecek postun ana div'ini bul
        cy.contains('h2', testBaslik)
            .parents('div.bg-white')
            .as('yeniVardiyaKarti');

        // b. O postun Sil butonuna tıkla
        cy.get('@yeniVardiyaKarti').contains('Sil').click();

        // c. Postun kaybolduğunu doğrula (En kritik kısım)
        cy.wait(4000); // ◀️ 4 saniye bekle (Silme sonrası gözlem)
        cy.contains('h2', testBaslik).should('not.exist');
    });

});