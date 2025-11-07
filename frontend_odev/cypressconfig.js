// cypress.config.js (Minimum Ayar, Çakışmasız Çalışması Gerekir)

const { defineConfig } = require("cypress");
const { addCucumberPreprocessorPlugin } = require("@badeball/cypress-cucumber-preprocessor");
const webpack = require("@cypress/webpack-preprocessor");

module.exports = defineConfig({
    e2e: {
        specPattern: "cypress/e2e/**/*.feature",
        baseUrl: 'http://localhost:3001',

        async setupNodeEvents(on, config) {
            // Cucumber'ı Webpack ile bağla
            await addCucumberPreprocessorPlugin(on, config);

            on(
                'file:preprocessor',
                webpack({
                    // Webpack'in ayarlarını burada veriyoruz.
                    webpackOptions: {
                        resolve: { extensions: ['.ts', '.js'] },
                        module: {
                            rules: [
                                {
                                    test: /\.feature$/,
                                    use: [
                                        { loader: 'cypress-cucumber-preprocessor/loader' },
                                    ],
                                },
                            ],
                        },
                    },
                })
            );
            return config;
        },
    },
});