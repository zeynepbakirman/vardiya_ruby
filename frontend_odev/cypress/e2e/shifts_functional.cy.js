describe('Vardiya Kaydı Oluşturma ve Silme İşlevi', () => {
    it('Yeni bir vardiya kaydı oluşturulmalı, listede görünmeli ve silinebilmeli', () => {
        const testBaslik = 'KANIT: Yeni Vardiya ' + Date.now();

        cy.visit('http://localhost:3001');
        cy.wait(1000);

        cy.get('input[name="title"]').type(testBaslik);
        cy.get('textarea[name="content"]').type('Cypress tarafından oluşturulmuş test kaydı.');

        // Daha güvenli seçim
        cy.get('[data-cy="create-shift-button"]').click();
        cy.wait(2000);

        // h3 etiketi içinde arama veya etiketsiz arama
        cy.contains(testBaslik, { timeout: 10000 }).should('be.visible');

        // İlgili kartı bul ve sil
        cy.contains(testBaslik)
            .parents('div.bg-yellow-100')
            .as('yeniKarti');

        cy.get('@yeniKarti').contains('Sil').click();

        // Kaydın artık listede olmadığını doğrula
        cy.contains(testBaslik, { timeout: 10000 }).should('not.exist');
    });
});
