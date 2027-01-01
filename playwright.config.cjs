'use strict';
const {defineConfig} = require('@playwright/test');
const executablePath = process.env.PW_CHROMIUM_EXECUTABLE_PATH;
const folder = process.env.PW_RESULT_FOLDER || 'test-results';
module.exports = defineConfig({
  testDir: './verification/tests',
  testMatch: '**/*.spec.cjs',
  fullyParallel: false,
  workers: 1,
  retries: 0,
  forbidOnly: true,
  timeout: 60000,
  expect: {timeout: 6000},
  outputDir: folder+'/attachments',
  reporter: [['list'], ['json', {outputFile: folder+'/results.json'}]],
  use: {
    browserName:'chromium',
    launchOptions: executablePath ? {executablePath} : {},
    locale:'zh-CN',
    timezoneId:'Asia/Shanghai',
    hasTouch: true,
    isMobile: true,
    deviceScaleFactor: 1,
    actionTimeout: 4500,
    navigationTimeout: 8000,
    serviceWorkers:'block',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure'
  },
  projects: [
    {name:'375x667',use:{viewport:{width:375,height:667}}},
    {name:'390x844',use:{viewport:{width:390,height:844}}}
  ]
});
