import {mkdir,writeFile} from 'node:fs/promises';
await mkdir('public/images/discovery',{recursive:true});
const pages={wolverine:'https://www.playstation.com/en-us/games/marvels-wolverine/',gta6:'https://www.rockstargames.com/VI',fable:'https://www.xbox.com/en-GB/games/fable',intergalactic:'https://www.playstation.com/en-us/games/intergalactic-the-heretic-prophet/',witcher4:'https://www.thewitcher.com/us/en/witcher4'};
const overrides={fable:'https://cms-assets.xboxservices.com/assets/1f/2d/1f2d6c0e-bcbb-49ed-8d98-19dc09f836ef.jpg?n=993888452001_GLP-Page-Hero-1084_1920x1080.jpg',witcher4:'https://public.cdn.cdpr.app/thewitcher/website/build/2850588407-432dcb33/_next/static/media/1920.3igs7guwxpfup.jpg'};
for(const [id,url] of Object.entries(pages)){
 try{const html=await (await fetch(url)).text();const tags=html.match(/<meta[^>]+>/gi)||[];const tag=tags.find(t=>/property=["']og:image["']/i.test(t));const raw=tag?.match(/content=["']([^"']+)/i)?.[1];if(!raw)throw Error('No image metadata');const imageUrl=new URL(overrides[id]||raw.replaceAll('&amp;','&'),url);const res=await fetch(imageUrl);if(!res.ok)throw Error(`${res.status}`);await writeFile(`public/images/discovery/${id}.jpg`,Buffer.from(await res.arrayBuffer()));console.log(id,imageUrl.href)}catch(e){console.error(id,String(e));process.exitCode=1}
}


