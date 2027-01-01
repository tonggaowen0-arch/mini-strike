'use strict';
const {test,expect} = require('./fixtures.cjs');

// Measure before interacting. Playwright can otherwise scroll a clipped item
// into view for a tap and conceal the original opening-screen defect.
async function inspectTable(run, label) {
  const view = await run.page.evaluate(async () => {
    await document.fonts.ready;
    await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
    await Promise.allSettled(document.getAnimations().filter(a=>a.effect?.getTiming().iterations!==Infinity).map(a=>a.finished));
    const area = document.querySelector('#table').getBoundingClientRect();
    const plates = [...document.querySelectorAll('#table .plate')];
    const blocked = [];
    let seen = 0;
    const counts = plates.map((plate,i) => {
      const items = [...plate.querySelectorAll('.it')];
      for (const [j,item] of items.entries()) {
        const r = item.getBoundingClientRect(), x = r.x+r.width/2, y = r.y+r.height/2;
        const other = document.elementFromPoint(x,y);
        if (r.width<=0 || r.height<=0 || x<area.left || x>=area.right ||
            y<area.top || y>=area.bottom || !other || !item.contains(other)) {
          blocked.push({plate:i+1,item:j+1,x:Math.round(x),y:Math.round(y)});
        }
        seen++;
      }
      return items.length;
    });
    const overflowPx = Math.max(0,...plates.map(el=>el.getBoundingClientRect().bottom-area.bottom));
    return {seen,counts,blocked,overflowPx:+overflowPx.toFixed(2),
      slots:document.querySelectorAll('#slots .slot:not(.lock)').length};
  });
  run.result[label] = view;
  await run.capture(label);
  return view;
}

function checkOpening(view) {
  const failures = [];
  if (view.counts.length !== 8 || !view.counts.every(n=>n>=2 && n<=4)) failures.push('portion-count');
  if (view.slots !== 5) failures.push('slot-count');
  if (view.blocked.length || view.overflowPx>1) failures.push('clipping');
  return failures;
}

async function launch(run, tag) {
  await run.open('dish',tag);
  await expect(run.page).toHaveTitle('出餐啦');
  const view = await inspectTable(run,'opening');
  const result = run.result;
  const failures = checkOpening(view);
  if (result.httpErrors.length || result.broken.length || result.exceptions.length) failures.push('resources');
  result.failures = failures;
  return view;
}

async function tapAndRestart(run, view) {
  const {page} = run;
  const plates = page.locator('#table .plate');
  const lastPlate = plates.last();
  await lastPlate.locator('.it').last().tap();
  await expect(lastPlate.locator('.it')).toHaveCount(view.counts.at(-1)-1);
  await expect(page.locator('#table .it')).toHaveCount(view.seen-1);
  run.result.afterTap = await page.locator('#table .it').count();
  await page.locator('#gear').tap();
  await page.getByRole('button',{name:'重来本关',exact:true}).tap();
  await expect(page.locator('#ov')).toBeHidden();
  await expect(page.locator('#pt')).toHaveText('0%');
  const restart = await inspectTable(run,'restart');
  expect(checkOpening(restart)).toEqual([]);
  run.clean();
}

for (const tag of ['4cbc1654','dcfeaaf1','2056f9f8','af377e42']) {
  test('@history '+tag+' 旧版与修复版对照',async ({run})=>{
    const v = await launch(run,tag);
    if (tag==='4cbc1654') {
      run.clean();
      expect(run.result.failures).toEqual(['clipping']);
      expect(v.overflowPx).toBeGreaterThan(1);
      expect(v.blocked.length).toBeGreaterThan(0);
      expect(v.blocked.every(item=>item.plate>=6)).toBe(true);
    } else if (tag==='2056f9f8') {
      expect(run.result.failures).toContain('resources');
      expect(run.result.httpErrors).toEqual([{status:404,path:run.result.path+'art.js'}]);
      expect(run.result.exceptions).toEqual([expect.stringMatching(/ART is not defined/)]);
      expect(v.seen).toBe(0);
      // Chromium may additionally cancel the same failing script request.
      for (const failure of run.result.broken) {
        expect(failure).toBe(run.result.path+'art.js net::ERR_ABORTED');
      }
    } else {
      expect(run.result.failures).toEqual([]);
      await tapAndRestart(run,v);
    }
  });
}

test('D01 出餐啦：开局无遮挡、点一份只减一份、重开',async ({run})=>{
  const v = await launch(run);
  run.clean();
  expect(run.result.failures).toEqual([]);
  await expect(run.page.locator('#lv')).toHaveText('第1关');
  await tapAndRestart(run,v);
});

test('D02 出餐啦：暂存格 5 到 7、暂停继续、重开重置',async ({run})=>{
  const {page} = run;
  await launch(run);
  expect(run.result.failures).toEqual([]);
  const open = page.locator('#slots .slot:not(.lock)');
  const unlock = page.locator('.tool[data-k="unlock"]');
  const values = [await open.count()];
  for (const n of [6,7,7]) {
    await unlock.tap();
    await expect(open).toHaveCount(n);
    values.push(await open.count());
  }
  await expect(unlock.locator('i')).toHaveText('0');
  await page.locator('#gear').tap();
  await page.getByRole('button',{name:'继续',exact:true}).tap();
  await expect(open).toHaveCount(7);
  await page.locator('#gear').tap();
  await page.getByRole('button',{name:'重来本关',exact:true}).tap();
  await expect(open).toHaveCount(5);
  await expect(unlock.locator('i')).toHaveText('2');
  values.push(await open.count());
  run.result.openSlots = values;
  run.clean();
});
