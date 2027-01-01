'use strict';
const {execFileSync} = require('node:child_process');
const {strict: assert} = require('node:assert');

// Git tree IDs of dish/ at each commit. Fetch full history for these tests.
// Loading the old blobs into memory keeps broken versions out of Pages.
const trees = new Map([
  ['4cbc1654', '6d816b0f175f41d1d647daeae3f9ec602910dcc3'],
  ['dcfeaaf1', '7215deaa659d64319b29399003e981d8208470dd'],
  ['2056f9f8', 'f728b08863081a55efcd083e2605211ce7776f24'],
  ['af377e42', 'a288ebe365bc0a6cb1b627b01ed49fd18663347c']
]);
const cache = new Map();

function snapshot(commit) {
  if (!trees.has(commit)) return;
  if (cache.has(commit)) return cache.get(commit);
  const tree = trees.get(commit);
  const git = (...args) => execFileSync('git', args, {cwd: __dirname});
  let names;
  try {
    names = git('ls-tree', '--full-tree', '--name-only', tree).toString().trim().split('\n');
  } catch (cause) {
    throw new Error('Missing Git history for '+commit+'. Use a full clone (fetch-depth: 0).', {cause});
  }
  const expected = commit === 'af377e42' ? ['art.js','game.js','index.html'] : ['game.js','index.html'];
  assert.deepEqual(names, expected, 'Unexpected resource list for '+commit);
  const files = new Map(names.map(name => [name,git('cat-file','blob',tree+':'+name)]));
  cache.set(commit, files);
  return files;
}
module.exports = {snapshot};
