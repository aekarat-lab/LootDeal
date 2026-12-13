import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
const browser=await chromium.launch({channel:'chrome'});
const page=await browser.newPage({viewport:{width:1440,height:1000}});
page.setDefaultTimeout(6000);
const errors=[];page.on('pageerror',error=>errors.push(error.message));
let apiFails=false,fxFails=false,wrongGame=false;
await page.route('https://www.cheapshark.com/api/1.0/**',async route=>{
 if(apiFails)return route.fulfill({status:503,json:{error:'offline'}});
 const url=new URL(route.request().url());
 if(url.pathname.endsWith('/stores'))return route.fulfill({json:[{storeID:'1',storeName:'Steam',isActive:1,images:{icon:'/img/stores/icons/0.png'}},{storeID:'15',storeName:'Fanatical',isActive:1,images:{icon:'/img/stores/icons/14.png'}}]});
 if(url.searchParams.has('steamAppID'))return route.fulfill({json:[{gameID:'236717',steamAppID:wrongGame?'999':'1245620',external:'ELDEN RING',cheapest:'20.00'}]});
 return route.fulfill({json:{info:{title:'ELDEN RING',steamAppID:'1245620',thumb:''},cheapestPriceEver:{price:'15.00',date:1751353695},deals:[{storeID:'1',dealID:'abc%2B123%3D',price:'30.00',retailPrice:'60.00',savings:'50'},{storeID:'15',dealID:'other%3D',price:'20.00',retailPrice:'50.00',savings:'60'},{storeID:'1',dealID:'invalid',price:'NaN',retailPrice:'60',savings:'0'}]}});
});
await page.route('https://api.frankfurter.dev/**',route=>fxFails?route.fulfill({status:503,json:{error:'offline'}}):route.fulfill({json:[{date:'2026-10-08',base:'USD',quote:'THB',rate:35},{date:'2026-10-08',base:'USD',quote:'EUR',rate:.9},{date:'2026-10-08',base:'USD',quote:'GBP',rate:.8},{date:'2026-10-08',base:'USD',quote:'JPY',rate:150}]}));
try {
 await page.goto('http://localhost:5173/game/elden-ring');
 await page.locator('.live-prices .best-offer').waitFor();
 assert.match(await page.locator('.live-prices .best-offer .price').innerText(),/20\.00/);
 assert.equal(await page.locator('.live-prices .offer-row').count(),2);
 assert.match(await page.locator('.live-prices .best-offer').innerText(),/Fanatical/);
 const link=await page.locator('.live-prices .offer-row a').first().getAttribute('href');
 assert.equal(new URL(link).hostname,'www.cheapshark.com');
 assert.ok(!link.includes('%25'),'Deal ID must not be double encoded');
 await page.getByLabel('สกุลเงิน').selectOption('THB');
 await page.waitForFunction(()=>document.querySelector('.live-prices .best-offer .price')?.textContent.includes('700.00'));
 assert.match(await page.locator('.currency-note').innerText(),/2026-10-08/);
 assert.match(await page.locator('.live-price-history').innerText(),/525\.00/);
 assert.equal(await page.locator('.live-price-history .recharts-wrapper').count(),0);
 await page.reload();await page.locator('.live-prices .best-offer').waitFor();
 assert.equal(await page.getByLabel('สกุลเงิน').inputValue(),'THB');
 await page.getByRole('button',{name:'PlayStation',exact:true}).click();
 assert.equal(await page.locator('.live-prices .offer-row').count(),0);
 await page.getByRole('button',{name:'PC',exact:true}).click();
 await page.getByRole('button',{name:'Deluxe',exact:true}).click();
 assert.equal(await page.locator('.live-prices .offer-row').count(),0);
 await page.getByRole('button',{name:'Standard',exact:true}).click();
 await page.locator('.live-prices .best-offer').waitFor();
 for(const width of [1440,1024,768,390]){
  await page.setViewportSize({width,height:1000});
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 }
 fxFails=true;await page.reload();await page.locator('.live-prices .best-offer').waitFor();
 await page.getByText('โหลดอัตราแลกเปลี่ยนไม่สำเร็จ แสดงราคา USD แทน').waitFor();
 assert.match(await page.locator('.live-prices .best-offer .price').innerText(),/20\.00/);
 apiFails=true;await page.reload();await page.locator('.live-prices [role="alert"]').waitFor();
 assert.equal(await page.locator('.live-prices .offer-row').count(),0);
 apiFails=false;await page.locator('.live-prices [role="alert"] button').click();await page.locator('.live-prices .best-offer').waitFor();
 wrongGame=true;await page.reload();await page.getByText('ยังไม่พบราคาของเกมนี้จาก CheapShark').waitFor();
 assert.equal(await page.locator('.live-prices .offer-row').count(),0);
 await page.getByRole('button',{name:'ข้อมูลตัวอย่าง',exact:true}).click();
 await page.locator('.history .recharts-line').waitFor();
 assert.equal(await page.locator('.live-prices').count(),0);
 assert.deepEqual(errors,[]);
 console.log('PASS: live offers, exact game matching, links, conversion, persistence, unsupported selections, history, errors/retry, demo mode, responsive.');
} finally {await browser.close()}
