import type { Platform } from '../types/game';
const platforms:Platform[]=['PC','PlayStation','Xbox','Nintendo Switch'];
export default function PlatformSelector({value,available,onChange}:{value:Platform;available:Platform[];onChange:(p:Platform)=>void}){return <div className="tabs platform-tabs" aria-label="เลือกแพลตฟอร์ม">{platforms.map(p=><button key={p} disabled={!available.includes(p)} aria-pressed={value===p} className={value===p?'selected':''} onClick={()=>onChange(p)}>{p}</button>)}</div>}
