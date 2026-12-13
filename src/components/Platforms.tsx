import { Monitor, Gamepad2 } from 'lucide-react';
import type { Platform } from '../types/game';
export default function Platforms({platforms,labels=false}:{platforms:Platform[];labels?:boolean}){return <div className="platforms">{platforms.map(p=><span key={p} title={p}>{p==='PC'?<Monitor size={15}/>:p==='PlayStation'?<b className="ps-icon">PS</b>:p==='Xbox'?<span className="xbox-icon">X</span>:<Gamepad2 size={16}/>} {labels&&<small>{p==='PlayStation'?'PS5':p==='Xbox'?'Xbox Series X|S':p}</small>}</span>)}</div>}
