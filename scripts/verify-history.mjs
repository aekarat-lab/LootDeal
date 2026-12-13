import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
const browser=await chromium.launch({channel:'chrome'});
const page=await browser.newPage({viewport:{width:1440,height:1000}});
const errors=[];page.on('pageerror',error=>errors.push(error.message));
await page.clock.install({time:new Date('2026-09-23T05:00:00Z')});
await page.goto('http://localhost:5173/game/monster-hunter-wilds');
await page.locator('.history .recharts-line').waitFor();
assert.equal(await page.getByRole('button',{name:'6M',exact:true}).getAttribute('aria-pressed'),'true');
assert.equal(await page.locator('.history-stats .green').innerText(),'฿990');
assert.equal(await page.locator('.history-stats time').getAttribute('datetime'),'2026-06-12');
assert.equal(await page.locator('.recharts-reference-dot').count(),1);
const counts=[];
for(const period of ['1M','3M','6M','1Y','ทั้งหมด']){
 await page.getByRole('button',{name:period,exact:true}).click();
 counts.push(await page.locator('.recharts-line-dot').count());
 assert.equal(await page.locator('.history-stats .green').innerText(),'฿990');
}
assert.deepEqual(counts,[4,6,9,12,14]);
await page.getByRole('button',{name:'6M',exact:true}).click();
await page.locator('.recharts-line-dot').nth(2).hover();
await page.locator('.history-tooltip').waitFor();
const tooltip=await page.locator('.history-tooltip').innerText();
assert.match(tooltip,/วันที่:/);assert.match(tooltip,/ราคา: ฿/);assert.match(tooltip,/ร้านค้า:/);
await page.getByRole('button',{name:'PlayStation',exact:true}).click();
await page.locator('.history .recharts-line').waitFor();
assert.equal(await page.locator('.history-stats .price').innerText(),'฿1,440');
assert.notEqual(await page.locator('.history-stats .green').innerText(),'฿990');
await page.getByRole('button',{name:'Deluxe',exact:true}).click();
await page.locator('.history .recharts-line').waitFor();
assert.equal(await page.locator('.history-stats .price').innerText(),'฿1,890');
for(const width of [1440,1024,768,390]){
 await page.setViewportSize({width,height:1000});
 await page.locator('.history').scrollIntoViewIfNeeded();
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 await page.locator('.history').screenshot({path:`test-results/history-${width}.png`});
}
await page.goto('http://localhost:5173/game/hades');
await page.getByText('ยังไม่มีข้อมูลประวัติราคาสำหรับเกมนี้').waitFor();
assert.equal(await page.locator('.history .recharts-wrapper').count(),0);
assert.deepEqual(errors,[]);
await browser.close();
console.log('PASS: default 6M, five date windows, calculated all-time low/date/marker, tooltip, platform/edition history, four widths, empty history.');
