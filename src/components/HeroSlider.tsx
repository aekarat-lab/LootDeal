import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import type { Game } from '../types/game';
import { money } from '../data/games';
import Platforms from './Platforms';
import { WishlistButton } from './GameCard';
export default function HeroSlider({games}:{games:Game[]}){
 const [slide,setSlide]=useState(0);const [hover,setHover]=useState(false);const [focus,setFocus]=useState(false);const [paused,setPaused]=useState(()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches);
 useEffect(()=>{if(hover||focus||paused||games.length<2)return;const timer=window.setTimeout(()=>setSlide(i=>(i+1)%games.length),6000);return()=>window.clearTimeout(timer)},[slide,hover,focus,paused,games.length]);
 if(!games.length)return null;
 return <section className="hero hero-slider" aria-label="เกมแนะนำ" aria-roledescription="carousel" onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)} onFocusCapture={()=>setFocus(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setFocus(false)}}>
 {games.map((game,index)=><div key={game.id} className={`hero-slide ${index===slide?'is-active':''}`} aria-hidden={index!==slide} inert={index!==slide} style={{backgroundImage:`url(${game.heroImage})`}}><div className="hero-shade"/><div className="hero-content container"><div className="hero-copy"><p className="eyebrow">#{game.popularityRank} เกมยอดนิยมตอนนี้</p>{game.slug==='monster-hunter-wilds'?<h1>MONSTER HUNTER<br/><em>WILDS</em></h1>:<h1 className="hero-slide-title">{game.title}</h1>}<h2>{game.description}</h2><p className="hero-description">{game.slug==='monster-hunter-wilds'?'สัมผัสการผจญภัยครั้งใหม่ในดินแดนที่ไร้ขีดจำกัด\nกับมอนสเตอร์สุดยิ่งใหญ่!':'ค้นพบการผจญภัยครั้งต่อไปของคุณ\nเปรียบเทียบราคาจากหลายร้าน ในที่เดียว'}</p><Platforms platforms={game.platforms} labels/><div className="hero-bottom"><div className="hero-original"><small>ราคาปกติ</small><del>{money(game.normalPrice)}</del></div><div><small>เริ่มต้น</small><strong className="hero-price">{money(game.lowestPrice)}</strong></div><div className="hero-discount"><small>ลดสูงสุด</small><span className="discount">-{game.discount}%</span></div><Link className="button hero-cta" to={`/game/${game.slug}`}>เปรียบเทียบราคา <ArrowRight size={19}/></Link><div className="hero-wishlist"><WishlistButton game={game}/><span>เพิ่มในรายการโปรด</span></div></div></div></div></div>)}
 <div className="hero-controls container"><div className="slide-dots">{games.map((game,index)=><button key={game.id} aria-label={`แสดง ${game.title}`} aria-pressed={index===slide} className={index===slide?'active':''} onClick={()=>setSlide(index)}/>)}</div><div className="slide-arrows"><button aria-label={paused?'เล่นสไลด์อัตโนมัติ':'หยุดสไลด์อัตโนมัติ'} onClick={()=>setPaused(value=>!value)}>{paused?<Play size={14}/>:<Pause size={14}/>}</button><button aria-label="เกมก่อนหน้า" onClick={()=>setSlide((slide+games.length-1)%games.length)}><ChevronLeft size={20}/></button><button aria-label="เกมถัดไป" onClick={()=>setSlide((slide+1)%games.length)}><ChevronRight size={20}/></button></div></div>
 </section>;
}

