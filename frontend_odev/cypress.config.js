const { defineConfig } = require('cypress');

module.exports = defineConfig({
    e2e: {
        // Test dosyamızın yolunu doğru bir şekilde belirtiyoruz
        specPattern: 'cypress/e2e/**/*.cy.js',

        // Next.js Frontend adresiniz
        baseUrl: 'http://localhost:3001',

        // Video kaydını varsayılan olarak açık tutuyoruz
        video: true,

        setupNodeEvents(on, config) {
            // Bu kısım boş kalacak, artık manuel importlarla uğraşmıyoruz.
            return config;
        },
    },
});