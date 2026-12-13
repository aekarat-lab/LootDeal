import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
const browser=await chromium.launch({channel:'chrome',headless:true});
const page=await browser.newPage({viewport:{width:1440,height:1000}});
const errors=[];page.on('pageerror',e=>errors.push(e.message));
await page.clock.install();
await page.goto('http://localhost:5173');
await page.locator('.hero-slide.is-active').waitFor();
const countdownCases=await page.evaluate(async()=>{
 const {daysUntilRelease}=await import('/src/utils/releaseCountdown.ts');
 return [
  daysUntilRelease('2026-11-19',new Date('2026-09-23T05:00:00Z')),
  daysUntilRelease('2026-11-19',new Date('2026-11-18T16:59:00Z')),
  daysUntilRelease('2026-11-19',new Date('2026-11-18T17:00:00Z')),
  daysUntilRelease('2026-11-19',new Date('2026-11-20T05:00:00Z')),
  daysUntilRelease(undefined),daysUntilRelease('2027'),daysUntilRelease('2026-02-30'),
 ];
});
assert.deepEqual(countdownCases,[57,1,0,null,null,null,null]);
assert.equal(await page.locator('.upcoming-list .upcoming-card').nth(1).locator('.release-countdown').count(),0);
const active=()=>page.locator('.hero-slide.is-active .hero-price').innerText();
assert.equal(await active(),'฿1,290');
await page.clock.runFor(6100);
assert.equal(await active(),'฿1,074');
assert.equal(await page.locator('.hero-slide.is-active .hero-original del').innerText(),'฿1,790');
assert.equal(await page.locator('.hero-slide.is-active .hero-cta').getAttribute('href'),'/game/elden-ring');
await page.locator('.hero').hover();
await page.clock.runFor(12000);
assert.equal(await active(),'฿1,074');
await page.mouse.move(5,5);await page.clock.runFor(6100);
assert.equal(await active(),'฿1,190');
await page.getByRole('button',{name:'แสดง Monster Hunter Wilds',exact:true}).click();
assert.equal(await active(),'฿1,290');
await page.getByRole('button',{name:'เกมก่อนหน้า',exact:true}).click();
assert.equal(await active(),'฿745');
await page.locator('.upcoming-featured .follow-button').click();
assert.equal(await page.locator('.upcoming-featured .follow-button').getAttribute('aria-pressed'),'true');
await page.locator('.upcoming-list .follow-button').first().click();
assert.equal(await page.locator('.upcoming-list .follow-button').first().getAttribute('aria-pressed'),'true');
await page.reload();await page.locator('.upcoming-featured').waitFor();
assert.equal(await page.locator('.upcoming-featured .follow-button').getAttribute('aria-pressed'),'true');
assert.equal(await page.locator('.upcoming-list .follow-button').first().getAttribute('aria-pressed'),'true');
await page.locator('.upcoming-list .follow-button').first().click();
await page.locator('.upcoming-featured .button').click();
await page.waitForURL('**/upcoming/grand-theft-auto-vi');
await page.getByRole('heading',{name:'Grand Theft Auto VI',exact:true,level:1}).waitFor();
assert.equal(await page.locator('.follow-button').getAttribute('aria-pressed'),'true');
await page.locator('.follow-button').click();
await page.goto('http://localhost:5173/upcoming');await page.locator('.upcoming-card').first().waitFor();
await page.getByRole('checkbox').check();assert.equal(await page.locator('.upcoming-card').count(),0);
await page.goto('http://localhost:5173/news');await page.locator('.news-card').first().click();await page.locator('.news-article').waitFor();
assert.ok(await page.locator('.news-article a[target="_blank"]').getAttribute('href'));
for(const width of [320,390,768,1024,1440]){
 await page.setViewportSize({width,height:900});
 for(const route of ['/','/upcoming','/upcoming/grand-theft-auto-vi','/news','/news/wolverine-launch']){
  await page.goto(`http://localhost:5173${route}`);await page.locator('.resource-state').waitFor({state:'detached'});
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`Overflow ${width} ${route}`);
  if(route==='/'){
   await page.evaluate(()=>document.fonts.ready);
   await page.locator('.news-section').scrollIntoViewIfNeeded();
   await page.waitForFunction(()=>Array.from(document.images).every(image=>image.complete));
   await page.evaluate(()=>window.scrollTo(0,0));
   await page.screenshot({path:`test-results/polish-${width}.png`,fullPage:true});
   for(let i=0;i<4;i++){
    await page.getByRole('button',{name:'เกมถัดไป',exact:true}).click();
    const hero=await page.locator('.hero').boundingBox();const cta=await page.locator('.is-active .hero-cta').boundingBox();
    assert.ok(cta.y+cta.height<hero.y+hero.height-35,`CTA overlaps controls at ${width}, slide ${i}`);
   }
  }
 }
}
// Exercise the service boundary's error/retry and empty states without a backend.
await page.goto('http://localhost:5173/upcoming');
await page.locator('.upcoming-catalog .upcoming-card').first().waitFor();
await page.evaluate(async()=>{const {catalogService}=await import('/src/services/catalog.ts');window.originalNews=catalogService.news;catalogService.news=async()=>{throw Error('test offline')};});
await page.locator('nav a[href="/news"]').click();await page.waitForURL('**/news');await page.getByRole('alert').waitFor();
await page.evaluate(async()=>{const {catalogService}=await import('/src/services/catalog.ts');catalogService.news=async()=>[];});
await page.getByRole('button',{name:'ลองอีกครั้ง'}).click();await page.getByText('ยังไม่มีข้อมูลในขณะนี้').waitFor();
assert.deepEqual(errors,[]);
console.log('PASS: 6-second autoplay, hover pause/resume, synchronized slide data, manual controls, persisted follows, news routes, service error/empty states, responsive 320–1440px.');
await browser.close();
