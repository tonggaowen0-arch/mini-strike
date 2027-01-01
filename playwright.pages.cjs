'use strict';
const {defineConfig} = require('@playwright/test');
const config = require('./playwright.config.cjs');
const {origin} = require('./verification/pages.cjs');
module.exports = defineConfig(config, {
  grepInvert: /@history/,
  timeout: 90000,
  use: {baseURL: origin, navigationTimeout: 30000}
});
