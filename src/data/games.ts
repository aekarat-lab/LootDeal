import type { Game, Platform, Edition, StoreOffer } from '../types/game';
import { stores, consoleStores } from './stores';
const all: Platform[] = ['PC','PlayStation','Xbox'];
const editions: Edition[] = ['Standard','Deluxe','Ultimate'];
const seeds = [
 ['monster-hunter-wilds','Monster Hunter Wilds','2246340',1990,1290,['Action','RPG'],'ออกล่าในโลกที่เต็มไปด้วยอันตราย'],
 ['baldurs-gate-3',"Baldur’s Gate 3",'1086940',1799,1259,['RPG','Strategy'],'ทุกทางเลือก เปลี่ยนเรื่องราวของคุณ'],
 ['elden-ring','ELDEN RING','1245620',1790,1074,['Action','RPG'],'ก้าวสู่ดินแดนมัชฌิมา และเขียนตำนานของคุณ'],
 ['black-myth-wukong','Black Myth: Wukong','2358720',1699,1190,['Action','Adventure'],'การเดินทางครั้งใหม่ของผู้ถูกลิขิต'],
 ['ea-sports-fc-25','EA SPORTS FC 25','2669320',1598,799,['Sports'],'เพื่อสโมสร เพื่อชัยชนะ'],
 ['cyberpunk-2077','Cyberpunk 2077','1091500',1490,745,['RPG','Action'],'สร้างตำนานของคุณใน Night City'],
 ['red-dead-redemption-2','Red Dead Redemption 2','1174180',1799,899,['Action','Adventure'],'ชีวิตนอกกฎหมาย ในยุคสุดท้ายของคาวบอย'],
 ['hogwarts-legacy','Hogwarts Legacy','990080',1590,795,['RPG','Adventure'],'โลกเวทมนตร์กำลังรอคุณอยู่'],
 ['the-witcher-3','The Witcher 3: Wild Hunt','292030',990,347,['RPG','Adventure'],'รับบทนักล่าอสูรในโลกที่ไม่เคยหลับใหล'],
 ['cities-skylines-2','Cities: Skylines II','949230',1490,899,['Simulation','Strategy'],'สร้างเมืองในฝันของคุณ'],
 ['hades','Hades','1145360',590,295,['Action','Roguelike'],'ฝ่าดินแดนแห่งความตาย'],
] as const;
export const games: Game[] = seeds.map((s,index) => {
 const [slug,title,app,normalPrice,lowestPrice,genres,description] = s;
 const platforms: Platform[] = index===9 ? ['PC'] : index===7||index===8||index===10 ? [...all,'Nintendo Switch'] : all;
 const offers: StoreOffer[] = platforms.flatMap((platform,p) => editions.flatMap((edition,e) => stores.map((store,i) => {
 const normal=normalPrice+e*600; const price=Math.min(normal,lowestPrice+e*450+p*150+i*95);
 const offerStore = platform !== 'PC' && i === 0 ? consoleStores[platform] : store;
 const url=platform==='PC'?store.search+encodeURIComponent(title):platform==='PlayStation'?'https://store.playstation.com/en-th/search/'+encodeURIComponent(title):platform==='Xbox'?'https://www.xbox.com/en-US/Search/Results?q='+encodeURIComponent(title):'https://www.nintendo.com/us/search/#q='+encodeURIComponent(title);
 return {store:offerStore.name,storeLogo:offerStore.logo,platform,edition,keyType:platform==='PC'?store.keyType:i===0?'Official Store':'Digital Key',price,normalPrice:normal,discount:Math.round((1-price/normal)*100),url,inStock:i!==2};
 })));
 return {status:'released',id:app,slug,title,cover:`/images/${app}-library_600x900_2x.jpg`,heroImage:`/images/${app}-library_hero.jpg`,genres:[...genres],popularityRank:index+1,platforms,normalPrice,lowestPrice,discount:Math.round((1-lowestPrice/normalPrice)*100),stores:offers,editions:[...editions],description};
});
// Replace this repository with HTTP requests when the API is ready.
export const gameRepository = { list: () => games, get: (slug: string) => games.find(g=>g.slug===slug), search: (query: string) => games.filter(g=>[g.title,...g.genres,...g.platforms].join(' ').toLowerCase().includes(query.toLowerCase())) };
export const money = (n: number) => `฿${n.toLocaleString('th-TH')}`;


