'use strict';
const fs = require('node:fs');
const path = require('node:path');
const {setTimeout: pause} = require('node:timers/promises');
const origin = 'https://tonggaowen0-arch.github.io';
const assets = {
  dish: ['', 'game.js?v=2', 'art.js?v=2'],
  'gudu-hotpot': ['', 'style.css', 'meat.js', 'veg.js', 'illustrations.js',
    'kitchen.js', 'levels.js', 'game.js', 'skyline.svg']
};

function expected(game) {
  return new Map(assets[game].map(file => {
    const filename = file.split('?')[0] || 'index.html';
    const bytes = fs.readFileSync(path.join(__dirname, '..', game, filename));
    return [origin + '/mini-strike/' + game + '/' + file, bytes];
  }));
}

// A push and the Pages build run independently. Poll only outstanding files
// before starting the browser tests. Never retry failed player interactions.
async function waitForPages() {
  const pending = new Map(Object.keys(assets).flatMap(game => [...expected(game)]));
  const deadline = Date.now() + 5 * 60_000;
  for (;;) {
    await Promise.all([...pending].map(async ([url, bytes]) => {
      try {
        const res = await fetch(url, {redirect:'error', cache:'no-cache', signal:AbortSignal.timeout(15000)});
        if (res.status === 200 && bytes.equals(Buffer.from(await res.arrayBuffer()))) pending.delete(url);
      } catch (e) {
        console.warn(url, e.message);
      }
    }));
    if (!pending.size) return console.log('All 12 public resources match this checkout.');
    if (Date.now() >= deadline) throw new Error('Pages version mismatch: '+[...pending.keys()].join(', '));
    console.log('Waiting on Pages:', [...pending.keys()].join(', '));
    await pause(15000);
  }
}
if (require.main === module) waitForPages().catch(e => { console.error(e); process.exitCode = 1; });
module.exports = {origin, expected};
