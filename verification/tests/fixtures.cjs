'use strict';
const { test: base, expect } = require('@playwright/test');
const { once } = require('node:events');
const makeServer = require('../serve.cjs');
const fs = require('node:fs/promises');
const pages = require('../pages.cjs');
const seed = 20270101;

// Fresh browser storage for each case. The default suite uses loopback.
// Only the separate Pages configuration can select the public site.
const test = base.extend({
  origin: [async ({}, use, worker) => {
    if (worker.project.use.baseURL === pages.origin) return use(pages.origin);
    const server = makeServer().listen(0,'127.0.0.1');
    await once(server,'listening');
    try { await use('http://127.0.0.1:'+server.address().port); }
    finally { server.closeAllConnections(); server.close(); }
  }, {scope:'worker'}],
  run: async ({ page, origin, browser }, use, info) => {
    const published = origin === pages.origin;
    const variant = published ? 'published' : info.title.includes('@history') ? 'history' : 'current';
    const responses = new Map();
    const result = {variant, scenario:info.title, viewport:info.project.name, repeat:info.repeatEachIndex + 1,
      chromium:browser.version(), seed, requests:[], httpErrors:[], exceptions:[], broken:[]};
    await page.route('**/*', async route => {
      const url = new URL(route.request().url());
      if (url.origin !== origin || route.request().method() !== 'GET') return route.abort('blockedbyclient');
      // Let the initial viewport resize happen before the historic script is
      // served. A resize after start() calls relayout() and masks the bug.
      if (!published && url.pathname.includes('/dish/') && url.pathname.endsWith('/game.js')) {
        await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))));
      }
      return route.continue();
    });
    page.on('pageerror',e => result.exceptions.push(e.message));
    page.on('requestfailed',r => result.broken.push(new URL(r.url()).pathname+' '+r.failure()?.errorText));
    page.on('response',r => {
      const entry = {status:r.status(), path:new URL(r.url()).pathname};
      result.requests.push(entry);
      if (published) responses.set(r.url(),r);
      if (entry.status >= 400) result.httpErrors.push(entry);
    });
    await page.addInitScript(x=>{
      Math.random = () => (x=(Math.imul(1664525,x)+1013904223)>>>0) / 4294967296;
    }, seed);
    const run = {
      page, result,
      async open(game, tag) {
        const url = origin+(tag ? '/history/'+tag : '')+'/mini-strike/'+game+'/';
        result.path = new URL(url).pathname;
        const response = await page.goto(url);
        expect(response.status()).toBe(200);
        expect(new URL(page.url()).pathname).toBe(result.path);
        if (published) {
          result.verifiedFiles = [];
          for (const [resource, bytes] of pages.expected(game)) {
            const loaded = responses.get(resource);
            expect(loaded?.status(), 'Missing public resource: '+resource).toBe(200);
            expect(bytes.equals(await loaded.body()), 'Stale public resource: '+resource).toBe(true);
            result.verifiedFiles.push(new URL(resource).pathname);
          }
        }
        result.client = await page.evaluate(()=>({
          width:document.documentElement.clientWidth, height:document.documentElement.clientHeight,
          innerWidth, innerHeight, visibleWidth:visualViewport.width, visibleHeight:visualViewport.height
        }));
        expect([result.client.width,result.client.height].join('x')).toBe(info.project.name);
      },
      clean() {
        expect(result.httpErrors,'Unexpected HTTP failures').toEqual([]);
        expect(result.exceptions,'Uncaught JS error').toEqual([]);
        expect(result.broken,'Request failed').toEqual([]);
      },
      async capture(label) {
        if (process.env.PW_PROOF !== '1') return;
        await page.screenshot({path:info.outputPath(label+'.png')});
      }
    };
    try { await use(run); }
    finally {
      result.testStatus = info.status;
      await fs.writeFile(info.outputPath('observation.json'),JSON.stringify(result,null,2)+'\n');
    }
  }
});
module.exports = {test,expect};
