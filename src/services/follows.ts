import { useSyncExternalStore } from 'react';
const key='lootdeal-followed';
let ids: string[]=[];
function read(){try{const value=JSON.parse(localStorage.getItem(key)||'[]');return Array.isArray(value)?value.filter((id:unknown):id is string=>typeof id==='string'):[]}catch{return []}}
ids=read();const listeners=new Set<()=>void>();
function notify(){listeners.forEach(fn=>fn())}
window.addEventListener('storage',event=>{if(event.key===key||event.key===null){ids=read();notify()}});
export const followRepository={getSnapshot:()=>ids,subscribe:(fn:()=>void)=>{listeners.add(fn);return()=>{listeners.delete(fn)}},toggle:(id:string)=>{ids=ids.includes(id)?ids.filter(value=>value!==id):[...ids,id];try{localStorage.setItem(key,JSON.stringify(ids))}catch{/* Keep this session usable if storage is unavailable. */}notify()}};
export function useFollowedGames(){const followed=useSyncExternalStore(followRepository.subscribe,followRepository.getSnapshot);return {ids:followed,toggle:followRepository.toggle}}
