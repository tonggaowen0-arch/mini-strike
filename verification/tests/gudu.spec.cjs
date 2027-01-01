'use strict';
const {test,expect} = require('./fixtures.cjs');
function firstButton(page,name) {
  return page.getByRole('button',{name,exact:true});
}
async function openFirst(run) {
  await run.open('gudu-hotpot');
  const {page} = run;
  await expect(page.locator('#level span')).toHaveText('第 1 关');
  await expect(page.locator('#count')).toHaveText('0/9');
  await expect(page.locator('#tray')).toHaveAttribute('aria-label','暂存盘 0/3');
  await expect(page.locator('#board .pick')).toHaveCount(27);
  await expect(page.locator('#undo')).toBeDisabled();
  const layout = await page.evaluate(()=>{
    const panel = document.querySelector('#game').getBoundingClientRect();
    const width=visualViewport.width, height=visualViewport.height;
    const items=[...document.querySelectorAll('#board .pick')];
    const controls=[...document.querySelectorAll('footer button')];
    const inside = el=>{
      const r=el.getBoundingClientRect();
      const x=r.x+r.width/2,y=r.y+r.height/2;
      return r.width>0 && r.height>0 && x>=0 && x<width && y>=0 && y<height &&
        el.contains(document.elementFromPoint(x,y));
    };
    return {panelWidth:+panel.width.toFixed(2), panelHeight:+panel.height.toFixed(2),
      itemHits:items.filter(inside).length, toolHits:controls.filter(inside).length,
      allItems:items.length, allTools:controls.length};
  });
  run.result.layout=layout;
  await run.capture('hotpot');
  run.clean();
  expect(layout.panelWidth, 'Game area wider than visible phone screen').toBeLessThanOrEqual(run.result.client.visibleWidth+1);
  expect(layout.itemHits,'Each ingredient must be directly tappable').toBe(27);
  expect(layout.toolHits,'All three tools must be on screen').toBe(3);
}

// Use only player-facing controls. The first board and its opening orders
// are fixed by the game. Reading labels avoids depending on animation frames.
test('G01 咕嘟火锅铺：暂存、刷新恢复、撤回、再次刷新',async ({run})=>{
  const {page} = run;
  await openFirst(run);
  const lotus = firstButton(page,'藕片，第1盘');
  await expect(page.locator('#guests [aria-label^="藕片，"]')).toHaveCount(0);
  await lotus.tap();
  const snapshot = async (stage, used, undo) => {
    await expect(page.locator('#tray')).toHaveAttribute('aria-label','暂存盘 '+used+'/3');
    await expect(page.locator('#slots .slot').first()).toHaveAttribute('aria-label',used?'藕片':'空位');
    await expect(page.locator('#board .pick')).toHaveCount(27-used);
    await expect(lotus).toHaveCount(1-used);
    await expect(page.locator('#undo b')).toHaveText(String(undo));
    run.result[stage] = {onBoard:27-used,inTray:used,undoRemaining:undo};
  };
  await snapshot('stored',1,3);
  await page.reload();
  await snapshot('reloaded',1,3);
  await run.capture('reloaded');
  await page.locator('#undo').tap();
  await snapshot('afterUndo',0,2);
  await expect(page.locator('#undo')).toBeDisabled();
  await page.reload();
  await snapshot('restored',0,2);
  await run.capture('restored');
  run.clean();
});

test('G02 咕嘟火锅铺：按订单下锅，出餐一次且刷新不重复结算',async ({run})=>{
  const {page} = run;
  await openFirst(run);
  const foods = ['肥牛卷，第1盘','小白菜，第1盘','香菇，第3盘'];
  for (const [i, name] of foods.entries()) {
    await firstButton(page,name).tap();
    await expect(page.locator('#board .pick')).toHaveCount(26-i);
    await expect(page.locator('#count')).toHaveText(i===2?'1/9':'0/9');
    // Do not tap the next ingredient while the previous transfer is in flight.
    await expect(page.locator('#effects .fly')).toHaveCount(0);
  }
  await expect(page.locator('#tray')).toHaveAttribute('aria-label','暂存盘 0/3');
  await page.reload();
  await expect(page.locator('#count')).toHaveText('1/9');
  await expect(page.locator('#board .pick')).toHaveCount(24);
  await expect(page.locator('#tray')).toHaveAttribute('aria-label','暂存盘 0/3');
  run.result.orderAfterReload={served:1,total:9,onBoard:24,inTray:0};
  run.clean();
});
