import { writeFile } from 'node:fs/promises';
for (const [file, slug] of [['epic', 'epicgames'], ['playstation', 'playstation']]) {
 const response=await fetch(`https://cdn.jsdelivr.net/npm/simple-icons@v14/icons/${slug}.svg`);
 if(!response.ok) throw new Error(`${slug}: ${response.status}`);
 await writeFile(`public/images/stores/${file}.svg`, await response.text());
 console.log(`Downloaded ${file} brand icon`);
}
