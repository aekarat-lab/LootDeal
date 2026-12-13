import { mkdir, writeFile } from 'node:fs/promises';
await mkdir('public/images/stores', { recursive: true });
const sources = {
  fanatical: 'https://www.fanatical.com/favicon.ico',
  steam: 'https://store.steampowered.com/favicon.ico',
  cdkeys: 'https://www.cdkeys.com/favicon.ico',
  epic: 'https://store.epicgames.com/favicon.ico',
  playstation: 'https://www.playstation.com/favicon.ico',
  xbox: 'https://www.xbox.com/favicon.ico',
  nintendo: 'https://www.nintendo.com/favicon.ico',
};
for (const [name, url] of Object.entries(sources)) {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
    if (!response.ok || !response.headers.get('content-type')?.includes('image')) throw new Error(`Invalid image response: ${response.status}`);
    await writeFile(`public/images/stores/${name}.ico`, Buffer.from(await response.arrayBuffer()));
    console.log(`Downloaded ${name}`);
  } catch (error) { console.error(`${name}: ${error.message}`); process.exitCode = 1; }
}
