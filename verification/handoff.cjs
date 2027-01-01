'use strict';
// Run from any working directory. Verify the handoff documents against their command list.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const read = name => fs.readFileSync(path.resolve(__dirname,'..',name),'utf8');
const rules=read('AGENTS.md');
const {scripts}=JSON.parse(read('package.json'));
const docs={};
for (const name of ['PROJECT','DECISIONS','MISTAKES','STATUS','ACCEPTANCE']) {
  const file = 'docs/'+name+'.md';
  assert.ok(rules.includes(']('+file+')'), 'AGENTS.md must link '+file);
  docs[name] = read(file);
  assert.ok(docs[name].trim().length>100,'Missing content in '+file);
}
for (const [name,folder,count,key] of [
  ['出餐啦','dish/',5,'dm_level'],
  ['咕嘟火锅铺','gudu-hotpot/',3,'gudu.night.2']]) {
  const row=docs.PROJECT.split('\n').find(line=>line.startsWith('| '+name+' |'));
  assert.ok(row, 'Missing project: '+name);
  const cols=row.split('|').map(s=>s.replaceAll('`','').trim());
  assert.deepEqual(cols.slice(2,5),[folder,String(count),key]);
  assert.ok(rules.split(name).slice(1).some(t=>t.split('。')[0].includes(count+' 个')),'Conflicting slot rule for '+name);
  console.log(name,folder,count,key);
}
for (const id of ['D01','D02','G01','G02']) {
  assert.ok(docs.ACCEPTANCE.includes('| '+id+' |'),'Missing test: '+id);
  assert.ok(docs.PROJECT.includes(id),'Missing project mapping: '+id);
}
for (const id of ['M01','M02','M03']) assert.ok(docs.MISTAKES.includes('## '+id));
for (const key of ['基准提交','未验证','下一步','复测']) assert.ok(docs.STATUS.includes(key),'Missing status: '+key);
for (const command of ['npm test','npm run test:history','npm run test:repeat','npm run test:published']) {
  assert.ok(scripts[command.split(' ').at(-1)],'Missing npm script: '+command);
  assert.ok(docs.ACCEPTANCE.includes('`'+command+'`'),'Missing command: '+command);
}
console.log('Handoff checks passed: 6 documents, 2 game contracts, 4 scenarios, 3 incident records.');
