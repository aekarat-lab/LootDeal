import { useCallback, useState } from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ReferenceDot } from 'recharts';
import { TrendingDown } from 'lucide-react';
import { money } from '../data/games';
import type { Platform, Edition } from '../types/game';
import type { HistoryPeriod, PriceHistoryEntry } from '../types/priceHistory';
import { priceHistoryService } from '../services/priceHistory';
import { useResource } from '../hooks/useResource';
import { filterHistory, historyDate, lowestHistory, normalizeHistory } from '../utils/priceHistory';

function HistoryTooltip({active,payload}:{active?:boolean;payload?:ReadonlyArray<{payload?:PriceHistoryEntry}>}) {
  const entry=payload?.[0]?.payload;
  if(!active || !entry)return null;
  return <div className="history-tooltip"><p>วันที่: {historyDate(entry.date)}</p><p>ราคา: <strong>{money(entry.price)}</strong></p><p>ร้านค้า: {entry.store}</p></div>;
}
export default function PriceHistory({gameId,platform,edition,price,normal}:{gameId:string;platform:Platform;edition:Edition;price:number;normal:number}) {
  const [period,setPeriod]=useState<HistoryPeriod>('6M');
  const loader=useCallback(()=>priceHistoryService.list(gameId,platform,edition),[gameId,platform,edition]);
  const {data,loading,error,retry}=useResource(loader);
  const history=filterHistory(normalizeHistory(data??[]),'ทั้งหมด');
  const lowest=lowestHistory(history);
  const visible=filterHistory(history,period);
  const lowestVisible=lowest && visible.some(entry=>entry.date===lowest.date && entry.price===lowest.price);
  return <section className="history" aria-label="ประวัติราคา">
    <div className="section-heading"><h2><TrendingDown size={23}/> ประวัติราคา</h2><div className="tabs history-periods" aria-label="ช่วงประวัติราคา">{(['1M','3M','6M','1Y','ทั้งหมด'] as const).map(value=><button key={value} className={value===period?'selected':''} onClick={()=>setPeriod(value)} aria-pressed={value===period}>{value}</button>)}</div></div>
    {loading?<p className="resource-state" role="status">กำลังโหลดประวัติราคา...</p>:error?<div className="resource-state" role="alert">โหลดประวัติราคาไม่สำเร็จ <button className="button small" onClick={retry}>ลองอีกครั้ง</button></div>:!history.length?<p className="resource-state">ยังไม่มีข้อมูลประวัติราคาสำหรับเกมนี้</p>:<>
      <div className="history-stats"><div>ราคาปัจจุบัน<strong className="price">{Number.isFinite(price)?money(price):'—'}</strong></div><div>ต่ำสุดตลอดกาล<strong className="green">{lowest&&money(lowest.price)}</strong>{lowest&&<time dateTime={lowest.date}>{historyDate(lowest.date)}</time>}</div><div>ราคาปกติ<strong className="history-normal">{money(normal)}</strong></div></div>
      {visible.length?<div className="chart" role="img" aria-label={`กราฟราคาต่ำสุด ${period} จำนวน ${visible.length} จุดข้อมูล`}><ResponsiveContainer width="100%" height={250}><LineChart data={visible} margin={{top:18,right:18,bottom:5,left:0}} accessibilityLayer><CartesianGrid stroke="#ffffff0b" vertical={false}/><XAxis dataKey="date" tickFormatter={date=>historyDate(String(date),true)} stroke="#92929b" tickLine={false} axisLine={false} minTickGap={35} tick={{fontSize:11}}/><YAxis stroke="#92929b" tickLine={false} axisLine={false} width={58} tickFormatter={value=>money(Number(value))} tick={{fontSize:11}}/><Tooltip content={<HistoryTooltip/>} cursor={{stroke:'#ffffff28'}}/><Line isAnimationActive={false} type="linear" dataKey="price" stroke="#ff6b00" strokeWidth={2} dot={{r:3,fill:'#ff6b00',stroke:'#121214',strokeWidth:2}} activeDot={{r:5,fill:'#ff6b00',stroke:'#f5f5f5',strokeWidth:2}}/>{lowestVisible&&lowest&&<ReferenceDot x={lowest.date} y={lowest.price} r={6} fill="#22c55e" stroke="#121214" strokeWidth={2}/>}</LineChart></ResponsiveContainer></div>:<p className="resource-state">ยังไม่มีข้อมูลในช่วงเวลานี้ ลองเลือกช่วงเวลาอื่น</p>}
      <p className="history-legend"><span/> จุดสีเขียวแสดงราคาต่ำสุดตลอดกาล{!lowestVisible&&' (อยู่นอกช่วงเวลาที่เลือก)'}</p>
      <p className="fine-print">ประวัติราคาจำลอง • {platform} · {edition} • {period} • ราคาเป็นเงินบาท</p>
    </>}
  </section>;
}
